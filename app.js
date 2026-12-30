const figures = document.querySelectorAll('figure');
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) entry.target.querySelector('video').pause();
  }
});
for (const figure of figures) {
  const video = figure.querySelector('video');
  const control = figure.querySelector('button');
  const update = () => {
    const action = video.paused ? 'Play' : 'Pause';
    control.textContent = action;
    control.setAttribute('aria-label', action + ' ' + video.getAttribute('aria-label'));
  };
  for (const name of ['play', 'pause', 'ended']) video.addEventListener(name, update);
  control.onclick = video.onclick = () => {
    if (video.paused) video.play().catch(() => { video.controls = true; });
    else video.pause();
  };
  observer.observe(figure);
}
function pauseVideos() {
  document.querySelectorAll('video').forEach(video => video.pause());
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseVideos(); });
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', e => { if (e.matches) pauseVideos(); });
