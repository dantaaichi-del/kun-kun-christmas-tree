/* Loop the audio track supplied by the site owner. */
(() => {
  const music = new Audio('background-music.m4a');
  music.loop = true;
  music.preload = 'auto';
  music.playsInline = true;
  let wantsMusic = true;
  let trying = false;
  const fallback = document.querySelector('#kun-fallback nav');
  const button = fallback ? document.createElement('button') : document.getElementById('soundToggle');
  if (!button) return;
  if (fallback) {
    button.type = 'button';
    button.id = 'fallback-music';
    fallback.appendChild(button);
  }
  function sync() {
    const playing = !music.paused;
    button.classList.toggle('muted', !playing);
    if (fallback) {
      button.classList.toggle('active', playing);
      button.textContent = playing ? '关闭音乐' : '开启音乐';
    }
    button.setAttribute('aria-label', playing ? '关闭背景音乐' : '开启背景音乐');
    button.setAttribute('aria-pressed', String(playing));
    button.title = playing ? '关闭背景音乐' : '开启背景音乐';
  }
  function play() {
    if (!wantsMusic || trying || !music.paused) return;
    trying = true;
    music.play().catch(() => {}).finally(() => { trying = false; sync(); });
  }
  button.addEventListener('click', e => {
    e.stopImmediatePropagation();
    if (music.paused) { wantsMusic = true; play(); }
    else { wantsMusic = false; music.pause(); }
    sync();
  }, true);
  const activate = e => {
    if (e.target === button || button.contains(e.target)) return;
    play();
  };
  document.addEventListener('pointerup', activate, true);
  document.addEventListener('click', activate, true);
  document.addEventListener('keydown', activate, true);
  music.addEventListener('playing', sync);
  music.addEventListener('pause', sync);
  music.addEventListener('error', sync);
  sync();
  play();
})();
