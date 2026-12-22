(function () {
  const { MODELS, TASKS } = window.MeterlineModels;
  const $ = s => document.querySelector(s);
  const money = n => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  let lastResult = null;

  function addLine(data) {
    const node = $('#lineTpl').content.cloneNode(true);
    const fs = node.querySelector('.line');
    const modelSel = fs.querySelector('.f-model');
    [...new Set(MODELS.map(m => m.provider))].forEach(p => {
      const g = document.createElement('optgroup'); g.label = p;
      MODELS.filter(m => m.provider === p).forEach(m => {
        const o = document.createElement('option');
        o.value = m.id; o.textContent = `${m.name} — ${m.tier}`;
        g.appendChild(o);
      });
      modelSel.appendChild(g);
    });
    const taskSel = fs.querySelector('.f-task');
    TASKS.forEach(t => { const o = document.createElement('option'); o.value = o.textContent = t; taskSel.appendChild(o); });
    if (data) fillLine(fs, data);
    fs.querySelector('.remove').onclick = () => { fs.remove(); save(); };
    fs.addEventListener('input', save);
    $('#lines').appendChild(fs);
    return fs;
  }
  function fillLine(fs, d) {
    fs.querySelector('.f-model').value = d.modelId;
    fs.querySelector('.f-requests').value = d.requests;
    fs.querySelector('.f-in').value = d.inputTokens;
    fs.querySelector('.f-out').value = d.outputTokens;
    fs.querySelector('.f-task').value = d.task;
    fs.querySelector('.f-quality').value = d.quality;
    fs.querySelector('.f-prefix').value = Math.round((d.prefixShare || 0) * 100);
    fs.querySelector('.f-batch').value = Math.round((d.batchShare || 0) * 100);
  }
  function readLines() {
    return [...document.querySelectorAll('.line')].map(fs => ({
      modelId: fs.querySelector('.f-model').value,
      requests: +fs.querySelector('.f-requests').value || 0,
      inputTokens: +fs.querySelector('.f-in').value || 0,
      outputTokens: +fs.querySelector('.f-out').value || 0,
      task: fs.querySelector('.f-task').value,
      quality: fs.querySelector('.f-quality').value,
      prefixShare: (+fs.querySelector('.f-prefix').value || 0) / 100,
      batchShare: (+fs.querySelector('.f-batch').value || 0) / 100,
    }));
  }
  // Form persists across reload; shared link (?r=) wins and strips email/company.
  function save() { try { localStorage.setItem('meterline-lines', JSON.stringify(readLines())); } catch (e) {} }
  function restore() {
    const shared = new URLSearchParams(location.search).get('r');
    if (shared) {
      try { JSON.parse(atob(shared)).forEach(addLine); calculate(); return; } catch (e) {}
    }
    try {
      const saved = JSON.parse(localStorage.getItem('meterline-lines') || 'null');
      if (saved && saved.length) { saved.forEach(addLine); return; }
    } catch (e) {}
    addLine();
  }

  function calculate() {
    const lines = readLines();
    if (!lines.length) return;
    const r = window.MeterlineEngine.analyse(lines);
    lastResult = r;
    $('#results').hidden = false;
    $('#curOut').textContent = money(r.current);
    $('#optOut').textContent = money(r.optimised);
    $('#saveOut').textContent = money(r.annualSaving);
    $('#verdict').textContent = r.monthlySaving > 1000
      ? 'You could save over $1,000/month. Talk to Meterline to lock in committed-use pricing.'
      : r.monthlySaving < 50
        ? 'You are already running efficiently — savings under $50/month. Join the price-drop list below.'
        : 'Solid savings available without dropping below your quality bar.';
    $('#perLine').innerHTML = r.results.map(x =>
      `<p><strong>${x.currentModel.provider} ${x.currentModel.name}</strong>: ${money(x.current)} → ` +
      `<strong>${x.recommended.provider} ${x.recommended.name}</strong> ${money(x.optimised)} ` +
      `(save ${money(x.saving)}/mo). ${x.reason}</p>`).join('');
    $('#top3').innerHTML = '<table><tr><th>Model</th><th>Tier</th><th>Monthly</th></tr>' +
      r.results[0].top3.map(t => `<tr><td>${t.model.provider} ${t.model.name}</td><td>${t.model.tier}</td><td>${money(t.monthly)}</td></tr>`).join('') + '</table>';
    drawChart(r.levers);
    $('#results').scrollIntoView({ behavior: 'smooth' });
  }

  function drawChart(levers) {
    const c = $('#chart'), ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const entries = Object.entries(levers);
    const max = Math.max(1, ...entries.map(e => e[1]));
    const palette = ['#245bff', '#4d86ff', '#00c6ff', '#7ee8e0', '#9db9ff'];
    entries.forEach(([k, v], i) => {
      const h = Math.max(4, (v / max) * 190), x = 50 + i * 135;
      ctx.fillStyle = palette[i % palette.length];
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, 230 - h, 80, h, [10, 10, 0, 0]); else ctx.rect(x, 230 - h, 80, h);
      ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 15px system-ui';
      ctx.fillText(k, x, 254); ctx.fillText(money(v), x, 220 - h);
    });
    ctx.fillStyle = '#c3d2ff'; ctx.font = 'bold 17px system-ui';
    ctx.fillText('Monthly saving by lever', 50, 24);
  }

  $('#addLine').onclick = () => { addLine(); save(); };
  $('#calcBtn').onclick = () => { save(); calculate(); };
  $('#parseBtn').onclick = () => {
    const r = window.MeterlineIntake.parseEnglish($('#english').value);
    $('#parseMsg').textContent = r.message + (r.inferred.length ? ' Inferred: ' + r.inferred.join(', ') + '.' : '');
    if (r.ok) {
      $('#lines').innerHTML = ''; addLine(r.line); save();
    }
  };
  // No backend yet (GitHub Pages is static): the lead is saved on this
  // device only, and the report goes out as a draft in the visitor's own
  // mail app. Nothing is sent automatically and the page says so.
  // A real backend would POST /api/leads with IP rate limit + a
  // transactional email provider; that needs accounts/keys we do not have.
  $('#leadForm').onsubmit = e => {
    e.preventDefault();
    const lead = { email: $('#leadEmail').value, company: $('#leadCompany').value,
      role: $('#leadRole').value, at: new Date().toISOString() };
    try {
      const all = JSON.parse(localStorage.getItem('meterline-leads') || '[]');
      all.push(lead); localStorage.setItem('meterline-leads', JSON.stringify(all));
    } catch (err) {}
    const r = lastResult;
    const body = r
      ? 'My Meterline LLM savings report\n\nCurrent: ' + money(r.current) + '/month\n' +
        'Optimised: ' + money(r.optimised) + '/month\nYou save: ' + money(r.annualSaving) + '/year\n\n' +
        'Report link: ' + location.origin + location.pathname + '?r=' + btoa(JSON.stringify(readLines()))
      : 'My Meterline LLM savings report';
    const a = document.createElement('a');
    a.href = 'mailto:' + encodeURIComponent(lead.email) +
      '?subject=' + encodeURIComponent('Your Meterline LLM savings report') +
      '&body=' + encodeURIComponent(body);
    a.textContent = 'Open email draft with this report';
    const msg = $('#leadMsg');
    msg.textContent = 'Saved on this device. Automatic email needs a backend (not wired yet) — ';
    msg.appendChild(a);
    msg.appendChild(document.createTextNode(' and press Send in your mail app.'));
  };
  $('#shareBtn').onclick = async () => {
    const url = location.origin + location.pathname + '?r=' + btoa(JSON.stringify(readLines()));
    try { await navigator.clipboard.writeText(url); $('#shareMsg').textContent = 'Share link copied. It shows models and savings, never your email.'; }
    catch (e) { $('#shareMsg').textContent = url; }
  };

  restore();
})();
