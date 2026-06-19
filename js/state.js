// ─── Estado Global da Partida ────────────────────────────────────────────────
const State = {
  score: 0,
  lives: 3,
  mode: '',

  reset(mode) {
    this.score = 0;
    this.lives = 3;
    this.mode = mode;
    document.getElementById('hud-score').textContent = '0';
  },

  addScore(pts) {
    this.score = Math.min(99999, this.score + pts);
    document.getElementById('hud-score').textContent = this.score;
  },

  setLives(n) {
    this.lives = n;
    const el = document.getElementById('hud-lives');
    el.textContent = n > 0 ? '❤️'.repeat(Math.min(n, 5)) : '';
    el.setAttribute('aria-label', `${Math.max(0, n)} vida${n !== 1 ? 's' : ''}`);
  },
};
