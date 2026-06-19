// ─── Modo Ordenar Fases ───────────────────────────────────────────────────────
const Ordering = (() => {
  let current = [];
  let dragSrc = null;
  let solved = false; // impede pontuação duplicada

  function start() {
    State.reset('order');
    solved = false;
    App.showHud('Ordenar Fases');
    document.getElementById('timer-wrap').style.display = 'none';
    document.getElementById('hud-lives').textContent = '';
    document.getElementById('btn-check').disabled = false;
    current = shuffle([...ORDER_STEPS]);
    render();
    App.showScreen('order');
  }

  function doShuffle() {
    solved = false;
    document.getElementById('btn-check').disabled = false;
    current = shuffle([...ORDER_STEPS]);
    render();
  }

  function render() {
    const container = document.getElementById('order-items');
    container.innerHTML = '';
    current.forEach((step, i) => {
      const div = document.createElement('div');
      div.className = 'order-item';
      div.draggable = true;
      div.dataset.id = step.id;
      div.setAttribute('role', 'listitem');
      div.innerHTML = `
        <span class="drag-handle" aria-hidden="true">⠿</span>
        <div class="order-kbd-btns" aria-label="Mover ${step.label}">
          <button class="btn-move btn-up" aria-label="Mover para cima" tabindex="0">↑</button>
          <button class="btn-move btn-dn" aria-label="Mover para baixo" tabindex="0">↓</button>
        </div>
        <span class="order-num" aria-hidden="true">${i + 1}</span>
        <span class="order-label">${step.label}</span>`;

      div.querySelector('.btn-up').addEventListener('click', (e) => { e.stopPropagation(); moveItem(div, -1); });
      div.querySelector('.btn-dn').addEventListener('click', (e) => { e.stopPropagation(); moveItem(div, +1); });
      div.addEventListener('dragstart', onDragStart);
      div.addEventListener('dragover',  onDragOver);
      div.addEventListener('drop',      onDrop);
      div.addEventListener('dragend',   onDragEnd);
      container.appendChild(div);
    });
  }

  function moveItem(div, dir) {
    const container = document.getElementById('order-items');
    const items = [...container.querySelectorAll('.order-item')];
    const idx = items.indexOf(div);
    const target = items[idx + dir];
    if (!target) return;
    if (dir === -1) container.insertBefore(div, target);
    else container.insertBefore(target, div);
    updateNums();
    // Devolve foco ao botão correspondente
    div.querySelector(dir === -1 ? '.btn-up' : '.btn-dn').focus();
  }

  function onDragStart(e) {
    dragSrc = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  }
  function onDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    document.querySelectorAll('.order-item').forEach(i => i.classList.remove('over'));
    this.classList.add('over');
  }
  function onDrop(e) {
    e.preventDefault();
    if (dragSrc === this) return;
    const all = [...document.querySelectorAll('.order-item')];
    const si = all.indexOf(dragSrc), ti = all.indexOf(this);
    const container = document.getElementById('order-items');
    if (si < ti) container.insertBefore(dragSrc, this.nextSibling);
    else         container.insertBefore(dragSrc, this);
    updateNums();
    this.classList.remove('over');
  }
  function onDragEnd() {
    this.classList.remove('dragging');
    document.querySelectorAll('.order-item').forEach(i => i.classList.remove('over'));
  }

  function updateNums() {
    document.querySelectorAll('.order-item').forEach((item, i) => {
      item.querySelector('.order-num').textContent = i + 1;
    });
  }

  function check() {
    if (solved) return; // bloqueia verificações repetidas após acerto total
    const items = [...document.querySelectorAll('.order-item')];
    let correct = 0;
    items.forEach((item, i) => {
      item.classList.remove('correct', 'wrong');
      if (parseInt(item.dataset.id) === i + 1) { item.classList.add('correct'); correct++; }
      else item.classList.add('wrong');
    });

    if (correct === ORDER_STEPS.length) {
      solved = true;
      document.getElementById('btn-check').disabled = true;
      const pts = ORDER_STEPS.length * 60; // 480 pts pela ordem perfeita
      State.addScore(pts);
      App.toast(`🎯 Perfeito! Ordem correta! +${pts} pts`, 2500);
      setTimeout(showResult, 1200);
    } else {
      // Sem pontuação em acertos parciais — só feedback visual
      App.toast(`${correct}/${ORDER_STEPS.length} etapas corretas. Continue ajustando!`, 3000);
    }
  }

  function showResult() {
    const isNew = Storage.saveBest('order', State.score);
    const pct = Math.round((State.score / (ORDER_STEPS.length * 60)) * 100);
    let grade;
    if (pct === 100) grade = { emoji: '🏆', title: 'Sequência Perfeita!', sub: 'Você domina o fluxo de trabalho BIM em britagem!' };
    else if (pct >= 75) grade = { emoji: '🥇', title: 'Muito Bom!',       sub: 'Quase lá! Revise a fase de construtibilidade e CDE.' };
    else if (pct >= 50) grade = { emoji: '🥈', title: 'Bom esforço!',     sub: 'Estude a ordem das etapas de federação e modelagem.' };
    else                grade = { emoji: '📚', title: 'Continue Praticando!', sub: 'Revise o fluxo BIM na página de referência e tente de novo.' };

    App.showResult({
      mode: 'order',
      score: State.score,
      extraStats: `<div class="result-stat"><div class="v">${pct}%</div><div class="l">Precisão</div></div>`,
      grade,
      isNew,
      onRetry: start,
    });
  }

  return { start, doShuffle, check };
})();
