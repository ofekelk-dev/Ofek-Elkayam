// Deterministic timeline: window.setTime(t) renders the exact state at time t (seconds).
(function () {
  const $ = (s) => document.querySelector(s);
  const app = $('#app');
  const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const prog = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const lerp = (a, b, p) => a + (b - a) * p;
  const center = (sel, dx = 0, dy = 0) => {
    const r = $(sel).getBoundingClientRect(), o = app.getBoundingClientRect();
    return [r.left - o.left + r.width / 2 + dx, r.top - o.top + r.height / 2 + dy];
  };

  const MOVES = [
    [0.6, 1.6, '#tile-Loops'],
    [2.2, 3.1, '#row-loop', -60],
    [3.4, 4.9, '#drop1'], // drag
    [5.9, 6.9, '#tile-AIAgents'],
    [7.4, 8.3, '#ag-3', -70],
    [8.6, 10.1, '#drop2'], // drag
    [10.8, 11.8, '#n-ls', 0, 10],
    [12.9, 13.8, '#dd'],
    [14.4, 14.9, '#opt-Entities', -60],
    [15.5, 16.4, '#cfg-save'],
    [17.5, 18.4, '#stepbtn'],
    [19.6, 20.8, '#simtog'],
    [22.0, 23.0, '#run'],
    [25.8, 26.7, '#next'],
    [29.0, 30.4, [1180, 900]],
  ];
  const CLICKS = [1.8, 3.3, 5.0, 7.0, 8.5, 10.2, 12.0, 14.0, 15.1, 16.6, 18.6, 21.0, 23.2, 26.9, 28.0];
  const START = [980, 760];

  // Targets are measured at the start of each move (layout at that moment) and cached.
  const cache = {};
  function target(i) {
    const m = MOVES[i];
    if (Array.isArray(m[2])) return m[2];
    return center(m[2], m[3] || 0, m[4] || 0);
  }

  function cursorAt(t) {
    let pos = START;
    for (let i = 0; i < MOVES.length; i++) {
      const [a, b] = MOVES[i];
      if (t < a) break;
      const from = pos;
      if (!cache[i]) cache[i] = target(i);
      const to = cache[i];
      const p = ease(prog(t, a, b));
      pos = [lerp(from[0], to[0], p), lerp(from[1], to[1], p)];
      if (t < b) break;
      pos = to;
    }
    return pos;
  }

  function setTab(name) {
    document.querySelectorAll('.tile').forEach((el) => {
      const on = el.id === 'tile-' + name.replace(' ', '');
      el.style.borderColor = on ? '#F1F1F3' : '#3E3E45';
      el.style.background = on ? '#33343A' : '#2A2A2F';
    });
    document.querySelectorAll('.pbody').forEach((el) => {
      el.style.display = el.id === 'body-' + name.replace(' ', '') ? 'flex' : 'none';
    });
  }
  const pop = (el, p) => { el.style.opacity = p; el.style.transform = `scale(${0.85 + 0.15 * p})`; };
  const show = (sel, on) => { $(sel).style.display = on ? (sel.startsWith('#drop') ? 'flex' : '') : 'none'; };

  window.setTime = function (t) {
    // Step Selection tab
    setTab(t >= 7.0 ? 'AI Agents' : t >= 1.8 ? 'Loops' : 'Actions');

    // Loop dropped
    const looped = t >= 5.0;
    show('#drop1', !looped);
    $('#scope').style.display = looped ? 'flex' : 'none';
    ['#n-ls', '#c3', '#drop2', '#n-ag', '#c4', '#n-le'].forEach((s, i) => pop($(s), ease(prog(t, 5.0 + i * 0.07, 5.4 + i * 0.07))));
    $('#scope').style.opacity = ease(prog(t, 5.0, 5.3));
    $('#c2').style.opacity = 1;
    $('#unsaved').style.opacity = ease(prog(t, 5.2, 5.6));

    // Agent dropped
    const agent = t >= 10.2;
    show('#drop2', !agent); show('#n-ag', agent);
    if (agent) pop($('#n-ag'), ease(prog(t, 10.2, 10.6)));

    // Config panel
    const cfgIn = ease(prog(t, 12.0, 12.5)), cfgOut = ease(prog(t, 16.6, 17.1));
    $('#config').style.transform = `translateX(${110 - 110 * cfgIn + 110 * cfgOut}%)`;
    $('#n-ls').firstElementChild.style.boxShadow = t >= 12.0 && t < 17.1 ? '0 0 0 3px #A8C7FA' : '';
    const menu = t >= 14.0 && t < 15.1;
    $('#dd-menu').style.opacity = menu ? ease(prog(t, 14.0, 14.2)) : 0;
    $('#dd').style.borderColor = menu || (t >= 13.8 && t < 15.3) ? '#A8C7FA' : '#3E3E45';
    const hoverOpt = t >= 14.7 && t < 15.1;
    $('#opt-Entities').style.background = hoverOpt ? '#3A3B41' : 'transparent';
    $('#dd-val').textContent = t >= 15.1 ? 'Entities' : 'Select';
    $('#dd-val').style.color = t >= 15.1 ? '#E8E8EA' : '#6E6E76';

    // Close Step Selection
    const close = ease(prog(t, 18.6, 19.2));
    $('#step').style.width = `${380 * (1 - close)}px`;
    $('#step').style.borderRightWidth = close >= 1 ? '0' : '1px';
    $('#stepbtn-l').textContent = t >= 18.6 ? 'Open Step Selection' : 'Close Step Selection';

    // Simulator
    const simOn = t >= 21.0;
    const tog = $('#simtog');
    tog.style.background = simOn ? '#A8C7FA' : '#4A4A50';
    tog.firstElementChild.style.left = `${2 + 16 * ease(prog(t, 21.0, 21.2))}px`;
    tog.firstElementChild.style.background = simOn ? '#0B1D3A' : '#C8C8CC';
    $('#simpill').style.opacity = ease(prog(t, 21.1, 21.4));
    const sp = ease(prog(t, 21.0, 21.6));
    $('#sim').style.transform = `translateY(${105 - 105 * sp}%)`;
    $('#flow').style.top = `${50 - 27 * sp}%`;

    // Run results
    const steps = [['#r1', '#n-tag', 23.6], ['#r2', '#n-act', 24.0], ['#r3', '#n-ls', 24.4], ['#r4', null, 24.8], ['#r5', '#n-ag', 25.2]];
    steps.forEach(([r, n, at]) => {
      $(r).style.opacity = ease(prog(t, at, at + 0.3));
      if (n) $(n + ' .ok').style.opacity = ease(prog(t, at, at + 0.3));
    });
    $('#n-le .ok').style.opacity = ease(prog(t, 28.6, 28.9));
    const iter = t >= 28.0 ? 3 : t >= 26.9 ? 2 : 1;
    $('#iter').textContent = `${iter} of 3`;
    $('#entity').textContent = ['185.220.101.4', '45.142.212.61', 'fin-db-02.corp'][iter - 1];
    const flash = Math.max(1 - prog(t, 26.9, 27.5), 1 - prog(t, 28.0, 28.6)) * (t >= 26.9 ? 1 : 0);
    $('#r5').style.background = `rgba(194,90,140,${0.18 * flash})`;
    const agGlow = t >= 25.2 && t < 28.9;
    $('#n-ag').firstElementChild.style.boxShadow = agGlow ? `0 0 0 3px rgba(194,90,140,${0.55 + 0.35 * flash})` : '';
    $('#next').style.background = (t >= 26.6 && t < 28.3) ? '#3A3B41' : 'transparent';

    // Cursor, click ripple, drag ghost
    const [cx, cy] = cursorAt(t);
    $('#cur').style.transform = `translate(${cx}px, ${cy}px)`;
    let rp = 0, rs = 0;
    for (const c of CLICKS) { if (t >= c && t < c + 0.4) { rp = 1 - (t - c) / 0.4; rs = (t - c) / 0.4; } }
    $('#ripple').style.opacity = rp;
    $('#ripple').style.transform = `scale(${0.4 + rs})`;
    const g = $('#ghost');
    const drag1 = t >= 3.3 && t < 5.0, drag2 = t >= 8.5 && t < 10.2;
    if (drag1 || drag2) {
      const src = drag1 ? '#row-loop' : '#ag-3';
      if (g.dataset.src !== src) { g.innerHTML = $(src).innerHTML; g.style.width = $(src).getBoundingClientRect().width + 'px'; g.dataset.src = src; }
      g.style.opacity = 0.85;
      g.style.transform = `translate(${cx - 30}px, ${cy - 22}px) rotate(-2deg)`;
      g.style.boxShadow = '0 12px 30px rgba(0,0,0,.5)';
    } else g.style.opacity = 0;
    const target = drag1 ? '#drop1' : drag2 ? '#drop2' : null;
    ['#drop1', '#drop2'].forEach((d) => { $(d).style.borderColor = d === target ? '#A8C7FA' : 'rgba(255,255,255,.6)'; $(d).style.background = d === target ? 'rgba(168,199,250,.08)' : 'transparent'; });
  };
  window.DURATION = 31.0;
  window.setTime(0);
})();
