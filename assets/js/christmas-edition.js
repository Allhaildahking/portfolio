/* Seasonal layer: automatically active Dec 25–31, 2026 in the visitor's local time. */
(function () {
  "use strict";
  var now = new Date();
  var start = new Date(2026, 11, 25, 0, 0, 0, 0);
  var end = new Date(2027, 0, 1, 0, 0, 0, 0);
  if (now < start || now >= end) return;

  document.body.classList.add("christmas-edition");
  var snow = document.createElement("div");
  snow.className = "holiday-snow";
  snow.setAttribute("aria-hidden", "true");
  document.body.appendChild(snow);

  var intro = document.querySelector(".home-intro");
  if (intro) {
    var kicker = document.createElement("div");
    kicker.className = "holiday-kicker";
    kicker.innerHTML = '<span class="holiday-star" aria-hidden="true">✦</span><span>MERRY CHRISTMAS · SEASON OF BUILDING</span>';
    intro.insertBefore(kicker, intro.firstChild);
  }

  var footer = document.querySelector(".timeline-footer");
  if (footer) {
    var banner = document.createElement("section");
    banner.className = "holiday-banner";
    banner.setAttribute("aria-label", "Christmas greeting");
    banner.innerHTML = '<strong>Wishing you and your family a <span class="holiday-script">Merry Christmas!</span></strong><span>May this season bring peace, fresh ideas, and greater things ahead. · EXPECT GREATNESS</span>';
    footer.parentNode.insertBefore(banner, footer);
  }
})();
