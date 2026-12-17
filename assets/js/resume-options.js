(() => {
  const choices = document.querySelector('#resume-options');
  const dialog = document.createElement('dialog');
  if (!choices || typeof dialog.showModal !== 'function') return;

  // Without dialog support, the original links lead to the two PDFs above the footer.
  dialog.id = 'resume-dialog';
  dialog.setAttribute('aria-labelledby', 'resume-heading');
  document.body.append(dialog);
  choices.removeAttribute('role');
  choices.removeAttribute('aria-labelledby');
  dialog.append(choices);

  const close = choices.querySelector('.cv-dismiss');
  close.hidden = false;
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  // Leave native Escape and Tab behavior intact, but keep site shortcuts out of this dialog.
  dialog.addEventListener('keydown', event => event.stopPropagation());

  function open() {
    if (dialog.open) return;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  document.querySelectorAll('[data-resume-open]').forEach(link => {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = link.className;
    trigger.setAttribute('data-resume-open', '');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.append(...link.childNodes);
    trigger.addEventListener('click', open);
    link.replaceWith(trigger);
  });
  if (location.hash === '#resume-options') open();
})();
