// ===== US Home Pros — site settings =====
// One tracking number per service (from the pay-per-call network).
// A page or button uses the number of its own service only. A service with no
// number here shows "Call line opening soon" instead of borrowing another number.
window.SITE_CONFIG = {
  numbers: {
    "hvac":     { display: "(839) 895-9989", dial: "+18398959989" },
    "plumbing": { display: "(839) 234-1634", dial: "+18392341634" }
    // "bath-remodel": { display: "(xxx) xxx-xxxx", dial: "+1xxxxxxxxxx" },
    // "roofing":      { display: "(xxx) xxx-xxxx", dial: "+1xxxxxxxxxx" },
    // "pest-control": { display: "(xxx) xxx-xxxx", dial: "+1xxxxxxxxxx" }
  },
  pixelId: "" // Meta Pixel ID, added later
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
  // Service for an element: nearest data-num on the element or a parent, else the page's data-service.
  function serviceOf(el) {
    var holder = el.closest('[data-num]');
    if (holder) return holder.getAttribute('data-num');
    return document.body.getAttribute('data-service') || '';
  }
  function fill() {
    document.querySelectorAll('[data-phone]').forEach(function (el) {
      var n = c.numbers[serviceOf(el)];
      el.textContent = n ? n.display : 'Call line opening soon';
    });
    document.querySelectorAll('a[data-call]').forEach(function (a) {
      var service = serviceOf(a);
      var n = c.numbers[service];
      if (!n) {
        a.removeAttribute('href');
        a.classList.add('soon');
        return;
      }
      a.setAttribute('href', 'tel:' + n.dial);
      a.addEventListener('click', function () {
        if (window.fbq) fbq('track', 'Contact', { content_category: service });
      });
    });
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
