// "Copy email address" buttons: copy Helen's address and confirm, for visitors whose email links don't open.
document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
  var label = btn.querySelector('[data-copy-label]');
  var original = label.textContent;
  btn.addEventListener('click', function () {
    var email = btn.getAttribute('data-copy-email');
    function done(ok) {
      label.textContent = ok ? 'Copied!' : email;
      btn.setAttribute('aria-live', 'polite');
      setTimeout(function () { label.textContent = original; }, 2500);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(fallback(email)); });
    } else { done(fallback(email)); }
  });
});
function fallback(text) {
  try {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'absolute'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    var ok = document.execCommand('copy');
    document.body.removeChild(ta); return ok;
  } catch (e) { return false; }
}
