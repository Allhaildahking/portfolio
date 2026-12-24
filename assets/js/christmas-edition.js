/* Seasonal portfolio layer: active Dec 25, 2026 through Jan 3, 2027 in visitor local time. */
(function () {
  "use strict";
  var now = new Date();
  var start = new Date(2026, 11, 25, 0, 0, 0, 0);
  var end = new Date(2027, 0, 4, 0, 0, 0, 0);
  if (now < start || now >= end) return;
  document.body.classList.add("christmas-edition");

  var snow = document.createElement("div");
  snow.className = "holiday-snow";
  snow.setAttribute("aria-hidden", "true");
  for (var i = 0; i < 36; i++) {
    var flake = document.createElement("span");
    flake.style.left = (Math.random() * 100).toFixed(2) + "%";
    flake.style.animationDuration = (8 + Math.random() * 10).toFixed(2) + "s";
    flake.style.animationDelay = (-Math.random() * 12).toFixed(2) + "s";
    flake.style.fontSize = (8 + Math.random() * 10).toFixed(0) + "px";
    flake.textContent = "❄";
    snow.appendChild(flake);
  }
  document.body.appendChild(snow);

  var footer = document.querySelector(".timeline-footer");
  if (footer && !document.querySelector(".holiday-banner") && !document.querySelector(".christmas-closing")) {
    var banner = document.createElement("section");
    banner.className = "holiday-banner";
    banner.setAttribute("aria-label", "Christmas greeting");
    banner.innerHTML = '<strong>Merry Christmas from Destiny!</strong><span>May this season bring joy, peace and greater success. · EXPECT GREATNESS</span>';
    footer.parentNode.insertBefore(banner, footer);
  }
})();
