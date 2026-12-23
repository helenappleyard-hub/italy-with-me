document.querySelectorAll('.it-video').forEach(function (fig) {
  var v = fig.querySelector('video'), b = fig.querySelector('.it-video__sound');
  if (!v || !b) return;
  b.addEventListener('click', function () {
    v.muted = !v.muted;
    if (!v.muted) { v.play(); }
    b.textContent = v.muted ? 'Sound on' : 'Sound off';
    b.setAttribute('aria-pressed', String(!v.muted));
  });
});
