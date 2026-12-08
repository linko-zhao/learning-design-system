// Keep loading controls focusable without allowing pointer, Enter, or Space activation.
document.addEventListener('click', event => {
  if (event.target.closest('.lds-button[aria-disabled="true"], .lds-icon-button[aria-disabled="true"]')) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);
