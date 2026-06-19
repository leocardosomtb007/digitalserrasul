// ─── Inicialização e Navegação ────────────────────────────────────────────────
const App = (() => {
  let toastTimer = null;

  // ── Partículas de fundo ───────────────────────────────────────────────────
  function initParticles() {
    const bg = document.getElementById('bg');
    const colors = ['#1a3a5c', '#e8720c', '#1e5799', '#0d4f8c'];
    for (let i = 0; i < 18; i++) {
      const d = document.createElement('div');
      d.className = 'particle';
      const sz = Math.random() * 60 + 20;
      d.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random() * 100}%;background:${colors[i % colors.length]};animation-duration:${12 + Math.random() * 18}s;animation-delay:${-Math.random() * 20}s`;
      bg.appendChild(d);
    }
  }

  // ── Telas ─────────────────────────────────────────────────────────────────
  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    target.classList.add('active');
    target.focus?.();
  }

  function showHud(mode) {
    document.getElementById('hud').classList.add('visible');
    document.getElementById('hud-mode').textContent = mode;
  }

  function hideHud() {
    document.getElementById('hud').classList.remove('visible');
  }

  function goHome() {
    Quiz.stopTimer();
    hideHud();
    State.reset('');
    document.getElementById('timer-wrap').style.display = 'none';
    updateHomeBests();
    showScreen('home');
  }

  // ── Melhor pontuação na home ──────────────────────────────────────────────
  function updateHomeBests() {
    ['quiz', 'match', 'order'].forEach(mode => {
      const el = document.getElementById(`best-${mode}`);
      if (!el) return;
      const best = Storage.getBest(mode);
      el.textContent = best > 0 ? `🏅 Recorde: ${best} pts` : '';
    });
  }

  // ── Tela de Resultado (compartilhada pelos 3 modos) ───────────────────────
  function showResult({ score, extraStats, grade, isNew, onRetry }) {
    hideHud();
    document.getElementById('result-emoji').textContent = grade.emoji;
    document.getElementById('result-grade').textContent = grade.title + (isNew ? ' 🆕' : '');
    document.getElementById('result-sub').textContent   = grade.sub;
    document.getElementById('result-stats').innerHTML   =
      `<div class="result-stat"><div class="v">${score}</div><div class="l">Pontuação</div></div>` +
      extraStats +
      (isNew
        ? `<div class="result-stat result-new"><div class="v">🏅</div><div class="l">Novo Recorde!</div></div>`
        : `<div class="result-stat"><div class="v">${Storage.getBest(State.mode)}</div><div class="l">Recorde</div></div>`);
    document.getElementById('btn-retry').onclick = onRetry;
    showScreen('result');
  }

  // ── Toast ──────────────────────────────────────────────────────────────────
  function toast(msg, dur = 2200) {
    const t = document.getElementById('toast');
    clearTimeout(toastTimer);
    t.textContent = msg;
    t.classList.add('show');
    toastTimer = setTimeout(() => t.classList.remove('show'), dur);
  }

  // ── Wire-up de eventos ────────────────────────────────────────────────────
  function init() {
    initParticles();
    updateHomeBests();

    document.getElementById('card-quiz').addEventListener('click',  Quiz.start);
    document.getElementById('card-match').addEventListener('click', Matching.start);
    document.getElementById('card-order').addEventListener('click', Ordering.start);

    document.getElementById('btn-back').addEventListener('click',    goHome);
    document.getElementById('btn-home').addEventListener('click',    goHome);
    document.getElementById('btn-next').addEventListener('click',    Quiz.next);
    document.getElementById('btn-shuffle').addEventListener('click', Ordering.doShuffle);
    document.getElementById('btn-check').addEventListener('click',   Ordering.check);

    // Pausa o timer quando a aba perde visibilidade — implementado no Quiz
    // (document.hidden já é verificado no setInterval)
  }

  return { showScreen, showHud, hideHud, goHome, showResult, toast, updateHomeBests, init };
})();

// ── Ponto de entrada ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', App.init);
