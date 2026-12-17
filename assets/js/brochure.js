/* The brochure gallery is limited to the selected designs. */
(() => {
  const $ = selector => document.querySelector(selector);
  const feature = $('#cfs-brochure'), modal = $('#cfs-dialog');
  const thumbs = Array.from(feature.querySelectorAll('[data-cfs-image]'));
  const preview = $('#cfs-page'), large = $('#cfs-large');
  const openers = [$('#cfs-enlarge'), $('#cfs-open')];
  const count = $('#cfs-count');
  const number = n => String(n).padStart(2, '0');
  let index = 0, trigger = null;
  function show(next) {
    index = (next + thumbs.length) % thumbs.length;
    const thumb = thumbs[index], url = thumb.dataset.cfsImage;
    const title = thumb.textContent.trim();
    thumbs.forEach(button => button.setAttribute('aria-pressed', String(button === thumb)));
    preview.src = url;
    preview.alt = thumb.dataset.alt;
    $('#cfs-note').textContent = thumb.dataset.note;
    $('#cfs-name').textContent = title;
    count.textContent = number(index + 1) + ' / ' + number(thumbs.length);
    openers[0].setAttribute('aria-label', 'Enlarge brochure preview, ' + title);
    openers.forEach(link => link.href = url);
    if (modal.open) {
      large.src = url;
      large.alt = thumb.dataset.alt;
      $('#cfs-original').href = url;
      $('.cfs-large-title').textContent = title + ' · ' + (index + 1) + ' of ' + thumbs.length;
    }
  }
  thumbs.forEach((thumb, pos) => thumb.addEventListener('click', () => show(pos)));
  count.hidden = false;
  $('.cfs-highlights').hidden = false;
  function keyboard(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const horizontal = event.key === 'ArrowRight' || event.key === 'ArrowLeft';
    const vertical = thumbs.includes(event.target) && (event.key === 'ArrowUp' || event.key === 'ArrowDown');
    if (!horizontal && !vertical) return;
    const columns = vertical ? getComputedStyle(thumbs[0].parentElement).gridTemplateColumns.split(' ').length : 1;
    if (vertical && columns >= thumbs.length) return;
    event.preventDefault();
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    show(index + (forward ? columns : -columns));
    if (thumbs.includes(event.target)) thumbs[index].focus({preventScroll:true});
  }
  feature.addEventListener('keydown', keyboard);
  if (typeof modal.showModal !== 'function') return;
  openers.forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', modal.id);
    link.addEventListener('click', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      trigger = link;
      modal.showModal();
      show(index);
    });
  });
  modal.addEventListener('keydown', keyboard);
  modal.querySelectorAll('[data-cfs-dir]').forEach(button => {
    button.addEventListener('click', () => show(index + Number(button.dataset.cfsDir)));
  });
  $('#cfs-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  modal.addEventListener('close', () => {
    large.removeAttribute('src');
    if (trigger) trigger.focus({preventScroll:true});
    trigger = null;
  });
  let start = null;
  const stage = $('.cfs-sheet');
  stage.addEventListener('touchstart',e => {start=e.touches.length===1 ? e.touches[0] : null}, {passive:true});
  stage.addEventListener('touchcancel',() => {start=null}, {passive:true});
  stage.addEventListener('touchend',e => {
    if (!start || e.touches.length) return;
    const x=e.changedTouches[0].clientX-start.clientX, y=e.changedTouches[0].clientY-start.clientY;
    if (Math.abs(x)>48 && Math.abs(x)>1.5*Math.abs(y)) show(index+(x<0?1:-1));
    start=null;
  }, {passive:true});
})();
