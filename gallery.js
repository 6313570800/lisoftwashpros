(() => {
  const dialog = document.querySelector('.viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const body = dialog.querySelector('.viewer-content');
  const title = dialog.querySelector('#viewer-title');
  let trigger = null;
  document.querySelectorAll('[data-gallery]').forEach(link => {
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      trigger = link;
      title.textContent = link.dataset.caption;
      const isVideo = link.dataset.gallery === 'video';
      const media = document.createElement(isVideo ? 'video' : 'img');
      if (isVideo) {
        media.controls = true;
        media.playsInline = true;
        media.preload = 'metadata';
        media.poster = link.querySelector('img').src;
        media.setAttribute('aria-label', title.textContent);
      } else { media.alt = link.querySelector('img').alt; }
      media.src = link.href;
      body.replaceChildren(media);
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      dialog.querySelector('button').focus();
      if (isVideo) media.play().catch(() => {});
    });
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    const video = body.querySelector('video');
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
    body.replaceChildren();
    document.body.style.overflow = '';
    if (trigger) trigger.focus();
  });
})();
