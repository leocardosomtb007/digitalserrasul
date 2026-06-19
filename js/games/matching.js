// ─── Modo Conectar Conceitos ──────────────────────────────────────────────────
const Matching = (() => {
  let selected = null;
  let hits = 0;
  let errs = 0;

  function start() {
    State.reset('match');
    hits = 0;
    errs = 0;
    selected = null;
    App.showHud('Conectar Conceitos');
    document.getElementById('timer-wrap').style.display = 'none';
    document.getElementById('hud-lives').textContent = '';
    render();
    App.showScreen('match');
  }

  function render() {
    document.getElementById('match-hits').textContent = 0;
    document.getElementById('match-errs').textContent = 0;
    document.getElementById('match-left').textContent = MATCH_PAIRS.length;

    const lefts  = shuffle(MATCH_PAIRS.map(p => p.left));
    const rights = shuffle(MATCH_PAIRS.map(p => p.right));

    const lc = document.getElementById('match-left-col');
    const rc = document.getElementById('match-right-col');
    lc.innerHTML = '';
    rc.innerHTML = '';

    lefts.forEach(txt => {
      const btn = document.createElement('button');
      btn.className = 'match-item';
      btn.dataset.key = txt;
      btn.dataset.side = 'left';
      btn.textContent = txt;
      btn.setAttribute('aria-label', `Conceito: ${txt}`);
      btn.addEventListener('click', () => select(btn));
      lc.appendChild(btn);
    });

    rights.forEach(txt => {
      const btn = document.createElement('button');
      btn.className = 'match-item';
      btn.dataset.key = txt;
      btn.dataset.side = 'right';
      btn.textContent = txt;
      btn.setAttribute('aria-label', `Descrição: ${txt}`);
      btn.addEventListener('click', () => select(btn));
      rc.appendChild(btn);
    });
  }

  function select(el) {
    if (el.classList.contains('matched')) return;
    const side = el.dataset.side;

    if (!selected) {
      if (side !== 'left') return;
      selected = el;
      el.classList.add('selected');
      el.setAttribute('aria-pressed', 'true');
      return;
    }

    if (side === 'left') {
      selected.classList.remove('selected');
      selected.setAttribute('aria-pressed', 'false');
      selected = el;
      el.classList.add('selected');
      el.setAttribute('aria-pressed', 'true');
      return;
    }

    // Validar par
    const leftKey = selected.dataset.key;
    const rightKey = el.dataset.key;
    const pair = MATCH_PAIRS.find(p => p.left === leftKey);

    if (pair && pair.right === rightKey) {
      selected.classList.remove('selected');
      selected.classList.add('matched');
      selected.disabled = true;
      el.classList.add('matched');
      el.disabled = true;
      hits++;
      document.getElementById('match-hits').textContent = hits;
      document.getElementById('match-left').textContent = MATCH_PAIRS.length - hits;
      State.addScore(100);
      App.toast('✅ Par correto! +100 pts');
      if (hits === MATCH_PAIRS.length) setTimeout(showResult, 600);
    } else {
      selected.classList.remove('selected');
      selected.classList.add('error');
      el.classList.add('error');
      errs++;
      document.getElementById('match-errs').textContent = errs;
      const s = selected;
      setTimeout(() => { s.classList.remove('error'); el.classList.remove('error'); }, 600);
      App.toast('❌ Par incorreto, tente novamente');
    }

    selected.setAttribute('aria-pressed', 'false');
    selected = null;
  }

  function showResult() {
    const bonus = Math.max(0, (8 - errs) * 50);
    State.addScore(bonus);
    const isNew = Storage.saveBest('match', State.score);
    let grade;
    if (errs === 0) grade = { emoji: '🎯', title: 'Perfeito!',            sub: 'Zero erros! Você domina as dimensões BIM.' };
    else if (errs <= 2) grade = { emoji: '🥇', title: 'Excelente!',       sub: `Apenas ${errs} erro(s). Quase perfeito!` };
    else if (errs <= 4) grade = { emoji: '🥈', title: 'Bom!',             sub: 'Revise as dimensões BIM para memorizar melhor.' };
    else               grade = { emoji: '📚', title: 'Continue estudando!', sub: 'Revise os conceitos na página de referência.' };

    App.showResult({
      mode: 'match',
      score: State.score,
      extraStats: `<div class="result-stat"><div class="v">${hits}/8</div><div class="l">Pares certos</div></div>
        <div class="result-stat"><div class="v">${errs}</div><div class="l">Erros</div></div>
        <div class="result-stat"><div class="v">+${bonus}</div><div class="l">Bônus precisão</div></div>`,
      grade,
      isNew,
      onRetry: start,
    });
  }

  return { start };
})();
