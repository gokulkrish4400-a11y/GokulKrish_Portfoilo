/* The page and poster captions are static. Only the enlarged preview needs a full-size image. */
(() => {
  const $ = selector => document.querySelector(selector);
  const dialog = $('#art-dialog'), image = $('#art-image'), original = $('#art-original');
  const source = $('#art-source'), caption = $('#art-caption'), note = $('#art-note');
  const posters = Array.from(document.querySelectorAll('.poster'));
  const reels = Array.from(document.querySelectorAll('.feature-reel'));
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const all = Array.from(document.querySelectorAll('button[data-art]'));
  let opener = null, current = 0, collection = all;
  $('#yr').textContent = new Date().getFullYear();

  function filterBy(button) {
    const brand = button.dataset.filter;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    [...posters,...reels].forEach(p => { p.hidden = brand !== 'all' && p.dataset.brand !== brand; });
    const shown = posters.filter(p => !p.hidden);
    const shownReels = reels.filter(r => !r.hidden);
    const gallery = $('#gallery');
    gallery.classList.toggle('filtered', brand !== 'all');
    $('#filter-result').textContent = shown.length + ' posters and ' + shownReels.length + (shownReels.length === 1 ? ' reel' : ' reels') + ' shown';
  }
  filters.forEach(button => button.addEventListener('click', () => filterBy(button)));
  if (filters.length) $('.filters').hidden = false;

  function show(index) {
    current = (index + collection.length) % collection.length;
    const button = collection[current], poster = button.closest('.poster');
    const parent = button.closest('article,figure'), link = parent.querySelector('.source');
    const isBanner = button.classList.contains('artwork');
    image.alt = button.querySelector('img').alt;
    original.href = image.src = button.dataset.art;
    caption.textContent = button.dataset.caption;
    $('#category').textContent = poster ? poster.dataset.kind : isBanner ? 'Exhibition graphics' : 'Print design';
    $('#client').textContent = poster ? poster.querySelector('.agency').textContent : 'DIDAC India';
    note.textContent = parent.querySelector('p').textContent;
    $('#art-count').textContent = (current + 1) + ' of ' + collection.length;
    source.hidden = !link;
    if (link) source.href = link.href;
    else source.removeAttribute('href');
    dialog.classList.toggle('art-dialog-wide', isBanner);
    dialog.scrollTop = 0;
  }
  function open(button, trigger) {
    opener = trigger;
    const filtered = $('#gallery').classList.contains('filtered');
    // A filtered slideshow stays within the chosen academy. The hero always opens the full collection.
    collection = !filtered || trigger !== button ? all :
      button.closest('.poster') ? all.filter(b => b.closest('.poster') && !b.closest('.poster').hidden)
        : all.filter(b => !b.closest('.poster'));
    show(collection.indexOf(button));
    dialog.showModal();
  }
  all.forEach(button => button.addEventListener('click', () => open(button,button)));
  document.querySelectorAll('[data-preview]').forEach(trigger => {
    const button = document.getElementById('post-' + trigger.dataset.preview).querySelector('[data-art]');
    trigger.addEventListener('click', () => open(button,trigger));
  });
  $('#art-prev').addEventListener('click', () => show(current - 1));
  $('#art-next').addEventListener('click', () => show(current + 1));
  $('#art-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    if (opener) opener.focus({preventScroll:true});
    opener = null;
  });
  let touch = null;
  const stage = dialog.querySelector('.stage');
  stage.addEventListener('touchstart', e => {
    touch = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  stage.addEventListener('touchcancel', () => {touch=null;});
  stage.addEventListener('touchend', e => {
    if (!touch || e.touches.length) return;
    const dx = e.changedTouches[0].clientX-touch.clientX, dy = e.changedTouches[0].clientY-touch.clientY;
    if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.5) show(current + (dx < 0 ? 1 : -1));
    touch=null;
  }, {passive:true});
  document.addEventListener('keydown', e => {
    if (document.querySelector('#cfs-dialog[open],#reel-dialog[open]') || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.isContentEditable ||
        /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (dialog.open) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        show(current + (e.key === 'ArrowRight' ? 1 : -1));
      }
      return;
    }
    if (!filters.length || !/^[hwc]$/i.test(e.key)) return;
    e.preventDefault();
    document.querySelector('[data-k="' + e.key.toLowerCase() + '"]').click();
  });
})();
