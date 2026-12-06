(() => {
  function syncChoices(panel) {
    panel.querySelectorAll('.condition-choices').forEach(group => {
      const selected = group.querySelector('.selected');
      group.classList.toggle('has-selection', !!selected);
      group.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
      const row = group.previousElementSibling;
      const field = row.querySelector('.condition-value');
      if (selected) {
        field.value = group.dataset.group === 'budget' ? selected.dataset.budget : selected.textContent.trim();
      }
      row.classList.toggle('has-value', !!field.value.trim());
      if (group.dataset.group === 'budget') {
        panel.querySelector('#budget').value = field.value;
        row.classList.toggle('has-budget', !!field.value);
      }
    });
  }
  const previousConditions = conditions;
  conditions = function () {
    previousConditions();
    const panel = Array.from(document.querySelectorAll('.condition-panel')).at(-1);
    panel.querySelectorAll('.condition-choices .selected').forEach(button => button.classList.remove('selected'));
    panel.querySelectorAll('.choice-check img').forEach(img => img.src = 'assets/condition-check-20261206.svg');
    const budget = panel.querySelector('#custom-budget');
    budget.insertAdjacentHTML('afterend', '<span class="condition-budget-unit">元</span>');
    panel.querySelectorAll('.condition-row .condition-value').forEach(field => {
      field.closest('.condition-row').classList.toggle('has-value', !!field.value.trim());
    });
    syncChoices(panel);
  };
  document.addEventListener('click', event => {
    const button = event.target.closest('.condition-choices button');
    if (button && !button.disabled) syncChoices(button.closest('.condition-panel'));
  });
  function editField(event) {
    const field = event.target.closest('.condition-panel .condition-value');
    if (!field) return;
    const row = field.closest('.condition-row');
    const group = row.nextElementSibling;
    if (group?.classList.contains('condition-choices')) {
      group.querySelectorAll('button').forEach(button => {
        button.classList.toggle('selected', group.dataset.group === 'budget'
          ? button.dataset.budget === field.value : button.textContent.trim() === field.value);
      });
      syncChoices(field.closest('.condition-panel'));
    }
    row.classList.toggle('has-value', !!field.value.trim());
  }
  document.addEventListener('input', editField);
  document.addEventListener('change', editField);
})();
