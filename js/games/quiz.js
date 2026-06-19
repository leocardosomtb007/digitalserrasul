// ─── Modo Quiz BIM ────────────────────────────────────────────────────────────
const Quiz = (() => {
  const LETTERS = ['A', 'B', 'C', 'D'];
  const TIME_PER_Q = 20;

  let deck = [];
  let qIdx = 0;
  let timer = null;
  let timeLeft = TIME_PER_Q;
  let waitingNext = false;

  function start() {
    State.reset('quiz');
    State.setLives(3);
    deck = shuffle(QUESTIONS); // perguntas embaralhadas, sem repetição
    qIdx = 0;
    waitingNext = false;
    App.showHud('Quiz BIM');
    document.getElementById('timer-wrap').style.display = 'block';
    App.showScreen('quiz');
    render();
  }

  function render() {
    waitingNext = false;
    const q = deck[qIdx];
    document.getElementById('q-category').textContent = q.category;
    document.getElementById('q-num').textContent = `Pergunta ${qIdx + 1} de ${deck.length}`;
    const pct = Math.round((qIdx / deck.length) * 100);
    const bar = document.getElementById('q-bar');
    bar.style.width = pct + '%';
    document.getElementById('q-progress').setAttribute('aria-valuenow', pct);
    document.getElementById('q-text').textContent = q.question;

    // Limpa feedback
    const fb = document.getElementById('q-feedback');
    fb.className = 'q-feedback';
    fb.textContent = '';

    const btnNext = document.getElementById('btn-next');
    btnNext.className = 'btn-next';

    // Embaralha índices das opções (mantém a correta)
    const indices = shuffle([0, 1, 2, 3]);
    const correctShuffled = indices.indexOf(q.correctIndex);

    const opts = document.getElementById('q-opts');
    opts.innerHTML = '';
    indices.forEach((origIdx, pos) => {
      const btn = document.createElement('button');
      btn.className = 'opt';
      btn.setAttribute('aria-label', `Opção ${LETTERS[pos]}: ${q.options[origIdx]}`);
      btn.innerHTML = `<div class="opt-inner"><span class="letter" aria-hidden="true">${LETTERS[pos]}</span>${q.options[origIdx]}</div>`;
      btn.addEventListener('click', () => answer(pos, btn, correctShuffled, q));
      opts.appendChild(btn);
    });

    startTimer();
  }

  function startTimer() {
    clearInterval(timer);
    timeLeft = TIME_PER_Q;
    updateTimerUI(TIME_PER_Q, TIME_PER_Q);
    timer = setInterval(() => {
      if (document.hidden) return; // pausa quando aba perde foco
      timeLeft--;
      updateTimerUI(timeLeft, TIME_PER_Q);
      if (timeLeft <= 0) { clearInterval(timer); timeExpired(); }
    }, 1000);
  }

  function updateTimerUI(t, max) {
    document.getElementById('timer-num').textContent = t;
    const arc = document.getElementById('timer-arc');
    const circ = 138.2;
    arc.style.strokeDashoffset = circ - (circ * (t / max));
    arc.style.stroke = t > 8 ? 'var(--a)' : t > 4 ? 'var(--y)' : 'var(--r)';
  }

  function stopTimer() { clearInterval(timer); }

  function timeExpired() {
    if (waitingNext) return;
    waitingNext = true;
    const q = deck[qIdx];
    document.querySelectorAll('.opt').forEach((b, pos) => {
      b.disabled = true;
      // Revela a correta: como as opções foram embaralhadas, procuramos pelo texto
      if (b.textContent.includes(q.options[q.correctIndex])) b.classList.add('reveal');
    });
    State.setLives(State.lives - 1);
    showFeedback(false, `⏰ Tempo esgotado! ${q.explanation}`);
    if (State.lives <= 0) { setTimeout(showResult, 1200); return; }
    document.getElementById('btn-next').className = 'btn-next show';
  }

  function answer(pos, btn, correctShuffled, q) {
    if (waitingNext) return;
    waitingNext = true;
    clearInterval(timer);
    document.querySelectorAll('.opt').forEach(b => b.disabled = true);
    if (pos === correctShuffled) {
      btn.classList.add('correct');
      const pts = Math.max(10, timeLeft * 5);
      State.addScore(pts);
      showFeedback(true, `✅ Correto! +${pts} pts — ${q.explanation}`);
    } else {
      btn.classList.add('wrong');
      document.querySelectorAll('.opt')[correctShuffled].classList.add('reveal');
      State.setLives(State.lives - 1);
      showFeedback(false, `❌ Errado! ${q.explanation}`);
    }
    if (State.lives <= 0) { setTimeout(showResult, 1400); return; }
    document.getElementById('btn-next').className = 'btn-next show';
  }

  function showFeedback(ok, msg) {
    const el = document.getElementById('q-feedback');
    el.textContent = msg;
    el.className = 'q-feedback show ' + (ok ? 'ok' : 'nok');
  }

  function next() {
    if (!waitingNext) return;
    qIdx++;
    if (qIdx >= deck.length) { showResult(); return; }
    render();
  }

  function showResult() {
    clearInterval(timer);
    document.getElementById('timer-wrap').style.display = 'none';
    const isNew = Storage.saveBest('quiz', State.score);
    App.showResult({
      mode: 'quiz',
      score: State.score,
      extraStats: `<div class="result-stat"><div class="v">${qIdx}/${deck.length}</div><div class="l">Respondidas</div></div>
        <div class="result-stat"><div class="v">${Math.max(0, 3 - State.lives)}</div><div class="l">Erros</div></div>`,
      grade: gradeFor(State.score),
      isNew,
      onRetry: start,
    });
  }

  function gradeFor(s) {
    if (s >= 700) return { emoji: '🏆', title: 'Especialista BIM!',    sub: 'Domínio completo sobre BIM e sistemas de britagem.' };
    if (s >= 500) return { emoji: '🥇', title: 'Excelente!',           sub: 'Você conhece bem o tema. Continue aprimorando!' };
    if (s >= 300) return { emoji: '🥈', title: 'Bom trabalho!',        sub: 'Revise os conceitos de LOD e CDE para ir mais longe.' };
    return        { emoji: '📚', title: 'Continue estudando!',  sub: 'Leia a página de referência e tente novamente.' };
  }

  return { start, next, stopTimer };
})();
