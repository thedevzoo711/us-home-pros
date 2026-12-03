// ===== US Home Pros — site settings (edit these values) =====
// PHONE: the tracking number from your pay-per-call network (Ringba etc.)
window.SITE_CONFIG = {
  phoneDisplay: "(800) 000-0000",   // shown on the page
  phoneDial: "+18000000000",        // used in the tel: link
  pixelId: ""                       // Meta Pixel ID, added after Pixel terms are accepted
};

(function () {
  var c = window.SITE_CONFIG;
  if (c.pixelId) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', c.pixelId);
    fbq('track', 'PageView');
  }
  function fill() {
    document.querySelectorAll('[data-phone]').forEach(function (el) { el.textContent = c.phoneDisplay; });
    document.querySelectorAll('a[data-call]').forEach(function (a) {
      a.setAttribute('href', 'tel:' + c.phoneDial);
      a.addEventListener('click', function () {
        var service = document.body.getAttribute('data-service') || 'home services';
        if (window.fbq) fbq('track', 'Contact', { content_category: service });
      });
    });
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
