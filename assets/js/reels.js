/* Use local video files and native playback controls. No media request until a reel is opened. */
(() => {
  const dialog = document.querySelector('#reel-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const video = dialog.querySelector('video');
  const fallback = dialog.querySelector('#reel-fallback');
  let opener = null;
  const captions = {
    diwali: [[0, 16.45, '[Orchestral music]']],
    'first-break': [
      [0, 0.88, '[Rain and soft piano]'],
      [0.9, 2.3, 'You earned your degree.'],
      [2.6, 4.15, 'You have big dreams.'],
      [4.5, 7.05, 'But why does your career still feel out of reach?'],
      [8.8, 11.8, 'Sometimes, all you need is the right skills'],
      [11.8, 13.1, 'and the right guidance.'],
      [13.12, 14.45, 'At Buddha’s Skill Academy,'],
      [14.46, 17.05, 'learn Java and Python full-stack development'],
      [17.06, 19.25, 'through hands-on training and practical projects.'],
      [19.4, 21.2, 'Build your confidence.'],
      [21.8, 23.6, 'Strengthen your skills.'],
      [24.35, 26.5, 'I have a strong foundation in computer science.'],
      [26.52, 28.93, 'I’m ready to contribute to your team’s success.'],
      [29.3, 30.98, 'Here is my portfolio binder.'],
      [31, 31.7, 'Excellent.'],
      [31.75, 33.05, 'Buddha’s Skill Academy.'],
      [33.26, 34.72, 'Learn skills.'],
      [35, 36.36, 'Build confidence.'],
      [36.6, 38.02, 'Shape your future.'],
      [38.2, 39.72, 'Enrol today.']
    ]
  };
  // In-memory cues work offline, including when index.html is opened directly.
  let track;
  function setCaptions(id) {
    if (!window.VTTCue || !video.addTextTrack) return;
    if (!track) track = video.addTextTrack('captions','English','en');
    const show = track.mode === 'showing';
    track.mode = 'hidden';
    for (const cue of Array.from(track.cues || [])) track.removeCue(cue);
    for (const line of captions[id]) track.addCue(new VTTCue(...line));
    track.mode = show ? 'showing' : 'disabled';
  }
  for (const link of document.querySelectorAll('.reel-link')) {
    link.addEventListener('click', event => {
      if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      opener = link;
      dialog.querySelector('#reel-title').textContent = link.dataset.title;
      dialog.querySelector('#reel-studio').textContent = link.dataset.studio;
      fallback.hidden = true;
      fallback.href = link.href;
      video.poster = link.querySelector('img').src;
      video.src = link.href;
      setCaptions(link.dataset.reel);
      dialog.showModal();
      video.play().catch(() => {
        if (dialog.open && video.error) fallback.hidden = false;
      });
    });
  }
  video.addEventListener('error', () => { if (dialog.open) fallback.hidden = false; });
  dialog.querySelector('#reel-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.load();
    if (opener) opener.focus({preventScroll:true});
    opener = null;
  });
})();
