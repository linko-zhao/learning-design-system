// Keep loading controls focusable without allowing pointer, Enter, or Space activation.
document.addEventListener('click', event => {
  if (event.target.closest('.lds-button[aria-disabled="true"], .lds-icon-button[aria-disabled="true"]')) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);

document.addEventListener('change', event => {
  const select = event.target.closest('select[data-value-output]');
  if (!select) return;
  document.getElementById(select.dataset.valueOutput).textContent = select.selectedOptions[0].textContent;
});
