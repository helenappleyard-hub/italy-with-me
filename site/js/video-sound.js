// Video polaroids: play once (muted) when scrolled into view, then stop.
// Buttons: Pause / Play and Sound on / off. Tapping the video also pauses or plays.
// Videos pause and go quiet when scrolled out of view.
document.querySelectorAll('.it-video').forEach(function (fig) {
  var v = fig.querySelector('video'), sound = fig.querySelector('.it-video__sound');
  if (!v || !sound) return;

  v.removeAttribute('autoplay');
  v.loop = false;

  var play = document.createElement('button');
  play.type = 'button';
  play.className = 'it-video__play';
  fig.insertBefore(play, sound);

  function refresh() {
    if (!v.paused) { play.textContent = 'Pause'; }
    else if (v.ended) { play.textContent = 'Play again'; }
    else { play.textContent = 'Play'; }
    play.setAttribute('aria-label', play.textContent + ' video');
    sound.textContent = v.muted ? 'Sound on' : 'Sound off';
    sound.setAttribute('aria-pressed', String(!v.muted));
  }

  function toggle() {
    if (v.paused) { v.play().catch(function () {}); } else { v.pause(); }
  }

  play.addEventListener('click', toggle);
  v.addEventListener('click', toggle);

  sound.addEventListener('click', function () {
    v.muted = !v.muted;
    if (!v.muted && v.paused) { v.play().catch(function () {}); }
    refresh();
  });

  v.addEventListener('play', refresh);
  v.addEventListener('pause', refresh);
  v.addEventListener('ended', function () {
    v.muted = true;
    refresh();
  });

  var played = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !played) {
          played = true;
          v.muted = true;
          v.play().catch(function () {});
        } else if (!e.isIntersecting && !v.paused) {
          v.pause();
          v.muted = true;
          refresh();
        }
      });
    }, { threshold: 0.5 }).observe(v);
  }

  refresh();
});
