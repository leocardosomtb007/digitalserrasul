// ─── Persistência de Recordes e Preferências ─────────────────────────────────
const STORAGE_KEY = 'bimBritagemData_v1';

const Storage = {
  _load() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch { return {}; }
  },

  _save(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch { /* storage indisponível */ }
  },

  getBest(mode) {
    return this._load().bests?.[mode] || 0;
  },

  // Retorna true se for novo recorde
  saveBest(mode, score) {
    const data = this._load();
    if (!data.bests) data.bests = {};
    const isNew = score > (data.bests[mode] || 0);
    if (isNew) {
      data.bests[mode] = score;
      this._save(data);
    }
    return isNew;
  },

  clear() {
    try { localStorage.removeItem(STORAGE_KEY); }
    catch { /* noop */ }
  },
};
