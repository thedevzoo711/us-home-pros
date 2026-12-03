// ===== US Home Pros — site settings =====
// Tracking numbers per service (from the pay-per-call network). "default" is used on pages without their own number.
window.SITE_CONFIG = {
  numbers: {
    "hvac":          { display: "(839) 895-9989", dial: "+18398959989" },
    "plumbing":      { display: "(839) 234-1634", dial: "+18392341634" },
    "default":       { display: "(839) 895-9989", dial: "+18398959989" }
  },
  pixelId: ""   // Meta Pixel ID, added later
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
    var service = document.body.getAttribute('data-service') || 'default';
    var n = c.numbers[service] || c.numbers["default"];
    document.querySelectorAll('[data-phone]').forEach(function (el) { el.textContent = n.display; });
    document.querySelectorAll('a[data-call]').forEach(function (a) {
      a.setAttribute('href', 'tel:' + n.dial);
      a.addEventListener('click', function () {
        if (window.fbq) fbq('track', 'Contact', { content_category: service });
      });
    });
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
