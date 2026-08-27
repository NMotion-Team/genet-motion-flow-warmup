(function () {
  const storageKey = 'genet-motion-flow-progress-v1';
  const modules = Array.from(document.querySelectorAll('.module'));
  const completedCount = document.getElementById('completedCount');
  const progressBar = document.getElementById('progressBar');

  function readState() {
    try {
      return JSON.parse(window.localStorage.getItem(storageKey) || '{}');
    } catch (_error) {
      return {};
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (_error) {
      // Progress persistence is optional; the page remains usable without it.
    }
  }

  function render(state) {
    let count = 0;
    modules.forEach((module) => {
      const id = module.dataset.module;
      const done = Boolean(state[id]);
      const button = module.querySelector('.module-check');
      module.classList.toggle('is-complete', done);
      button.setAttribute('aria-pressed', String(done));
      if (done) count += 1;
    });

    completedCount.textContent = String(count);
    progressBar.style.width = `${(count / modules.length) * 100}%`;
  }

  const state = readState();
  modules.forEach((module) => {
    module.querySelector('.module-check').addEventListener('click', () => {
      const id = module.dataset.module;
      state[id] = !state[id];
      saveState(state);
      render(state);
    });
  });

  render(state);
})();

