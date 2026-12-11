export function createConfirmation(dialog, { onConfirm, onVisibility }) {
  const cancel = dialog.querySelector('[value="cancel"]');
  const confirm = dialog.querySelector('[value="confirm"]');
  const nativeModal = typeof dialog.showModal === 'function';
  let opener;
  let background = [];

  function keepFocus(event) {
    if (!dialog.contains(event.target)) cancel.focus();
  }

  function open(trigger) {
    if (dialog.hasAttribute('open')) return;
    opener = trigger;
    if (nativeModal) {
      dialog.showModal();
    } else {
      background = [...dialog.parentElement.children].filter(element => element !== dialog).map(element => ({
        element, inert: element.hasAttribute('inert'), hidden: element.getAttribute('aria-hidden')
      }));
      for (const { element } of background) {
        element.setAttribute('inert', '');
        element.setAttribute('aria-hidden', 'true');
      }
      dialog.classList.add('arcade-confirm-fallback');
      dialog.setAttribute('open', '');
      document.addEventListener('focusin', keepFocus);
    }
    onVisibility?.(true);
    cancel.focus({ preventScroll: true });
  }

  function close(confirmed) {
    if (!dialog.hasAttribute('open')) return;
    if (nativeModal) {
      dialog.close();
    } else {
      document.removeEventListener('focusin', keepFocus);
      for (const { element, inert, hidden } of background) {
        element.toggleAttribute('inert', inert);
        if (hidden === null) element.removeAttribute('aria-hidden');
        else element.setAttribute('aria-hidden', hidden);
      }
      background = [];
      dialog.removeAttribute('open');
    }
    onVisibility?.(false);
    if (confirmed) onConfirm();
    else if (opener?.isConnected) opener.focus({ preventScroll: true });
    opener = undefined;
  }

  cancel.addEventListener('click', () => close(false));
  confirm.addEventListener('click', () => close(true));
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    close(false);
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close(false);
    } else if (event.key === 'Tab') {
      const first = event.shiftKey ? confirm : cancel;
      const last = event.shiftKey ? cancel : confirm;
      if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  return { open, get opened() { return dialog.hasAttribute('open'); } };
}
