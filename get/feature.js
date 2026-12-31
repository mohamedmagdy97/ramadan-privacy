// One right button on a phone, both on a computer. `?s=fb` (ig, tt, wa, yt…)
// tags the source for Google Play's install stats; nothing is stored here.
(function () {
  var ua = navigator.userAgent || '';
  var s = (new URLSearchParams(location.search).get('s') || 'link').replace(/[^a-z0-9_-]/gi, '').slice(0, 20);
  var f = (location.pathname.match(/get\/([a-z]+)/) || [])[1] || 'get';
  var play = document.getElementById('play'), ios = document.getElementById('ios');
  play.href += '&referrer=' + encodeURIComponent('utm_source=' + s + '&utm_medium=social&utm_campaign=' + f);
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) play.hidden = true;
  else if (/Android/i.test(ua)) ios.hidden = true;
})();
