(() => {
  const form = $('#composer'), input = $('#input');
  $('#reset').innerHTML = '<img src="assets/composer-plus-circle-20261206.svg" alt="">';
  $('#send').innerHTML = '<img src="assets/composer-send-20261206.svg" alt="">';
  function layoutComposer() {
    const active = taskStatus === 'running' || taskStatus === 'paused';
    const hasText = !!input.value.trim();
    form.classList.remove('multiline-draft');
    input.style.height = '0px';
    const multiline = !active && hasText && (input.value.includes('\n') || input.scrollHeight > 48);
    form.classList.toggle('multiline-draft', multiline);
    input.style.height = '0px';
    const naturalHeight = input.scrollHeight;
    const height = active || !multiline ? 48 : Math.min(63, Math.max(42, naturalHeight));
    form.style.setProperty('--draft-text-height', height + 'px');
    input.style.height = height + 'px';
    input.style.overflowY = naturalHeight > height ? 'auto' : 'hidden';
    form.dataset.composerState = active ? taskStatus : !hasText ? 'empty' : multiline ? 'multiline' : 'single';
    if (active) {
      $('#send').hidden = true;
      $('#voice').hidden = false;
    }
    document.querySelector('.screen').style.setProperty('--composer-footer-height', (form.closest('footer').offsetHeight + 12) + 'px');
  }
  resizeDraft = layoutComposer;
  const previousComposerState = composerState;
  composerState = function () { previousComposerState(); layoutComposer(); };
  const previousTaskControls = renderTaskControls;
  let wasActive = false;
  renderTaskControls = function () {
    const active = taskStatus === 'running' || taskStatus === 'paused';
    if (active && !wasActive) input.value = '';
    wasActive = active;
    previousTaskControls();
    layoutComposer();
  };
  input.addEventListener('input', layoutComposer);
  window.addEventListener('resize', layoutComposer);
  form.addEventListener('submit', () => queueMicrotask(layoutComposer));
  composerState();
})();
