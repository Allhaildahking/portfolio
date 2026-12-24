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

/* ---- Extra seasonal features (active window only) ---- */
(function () {
  "use strict";
  var now = new Date();
  if (now < new Date(2026, 11, 25) || now >= new Date(2027, 0, 4)) return;

  /* 1. Live countdown to New Year in the footer banner */
  var newYear = new Date(2027, 0, 1, 0, 0, 0, 0);
  var countdownEl = document.createElement("span");
  countdownEl.className = "holiday-countdown";
  countdownEl.setAttribute("aria-live", "off");
  function tick() {
    var ms = newYear - new Date();
    if (ms <= 0) { countdownEl.textContent = "Happy New Year! 🎆"; return; }
    var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    countdownEl.textContent = d + "d " + h + "h " + m + "m until 2027";
  }
  tick();
  window.setInterval(tick, 30000);
  var banner = document.querySelector(".holiday-banner");
  if (banner) banner.appendChild(countdownEl);

  /* 2. Ornament drop: tap or click the hero tree to hang a bauble. Count is remembered per browser. */
  var art = document.querySelector(".christmas-hero-art");
  if (art) {
    var layer = document.createElement("div");
    layer.className = "ornament-layer";
    var counter = document.createElement("p");
    counter.className = "ornament-count";
    counter.setAttribute("aria-live", "polite");
    art.appendChild(layer);
    art.parentNode.appendChild(counter);
    var colors = ["#d42a2a", "#f5c451", "#2fa35a", "#ff4d4d"];
    var count = 0;
    try { count = parseInt(localStorage.getItem("ornaments") || "0", 10) || 0; } catch (e) {}
    function show() { counter.textContent = count ? "You've hung " + count + " ornament" + (count === 1 ? "" : "s") + " on the tree 🎄" : "Tap the tree to hang an ornament 🎄"; }
    show();
    art.addEventListener("click", function (ev) {
      var rect = art.getBoundingClientRect();
      var x = ((ev.clientX - rect.left) / rect.width) * 100;
      var y = ((ev.clientY - rect.top) / rect.height) * 100;
      var b = document.createElement("span");
      b.className = "ornament";
      b.style.left = x.toFixed(1) + "%";
      b.style.top = y.toFixed(1) + "%";
      b.style.background = colors[count % colors.length];
      layer.appendChild(b);
      count += 1;
      try { localStorage.setItem("ornaments", String(count)); } catch (e) {}
      show();
    });
  }

  /* 3. Type "merry" or "noel" anywhere for a confetti burst */
  var typed = "";
  document.addEventListener("keydown", function (ev) {
    if (ev.key.length !== 1) return;
    typed = (typed + ev.key.toLowerCase()).slice(-5);
    if (typed.slice(-5) === "merry" || typed.slice(-4) === "noel") { typed = ""; burst(); }
  });
  function burst() {
    var box = document.createElement("div");
    box.className = "confetti";
    box.setAttribute("aria-hidden", "true");
    var pieces = ["#d42a2a", "#f5c451", "#2fa35a", "#fff"];
    for (var i = 0; i < 70; i++) {
      var p = document.createElement("i");
      p.style.left = (Math.random() * 100).toFixed(1) + "%";
      p.style.background = pieces[i % pieces.length];
      p.style.animationDelay = (Math.random() * 0.4).toFixed(2) + "s";
      p.style.transform = "rotate(" + Math.floor(Math.random() * 360) + "deg)";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    window.setTimeout(function () { box.remove(); }, 3200);
  }

  /* 4. Gift box on the projects page: opens a random project */
  var heading = document.querySelector(".christmas-projects-heading, .projects-heading, main h1, .project-list");
  var links = Array.prototype.slice.call(document.querySelectorAll("a[href*='projects.html#']"));
  if (heading && links.length && location.pathname.indexOf("projects") !== -1) {
    var gift = document.createElement("button");
    gift.type = "button";
    gift.className = "gift-box";
    gift.textContent = "🎁 Open a surprise project";
    gift.addEventListener("click", function () {
      var pick = links[Math.floor(Math.random() * links.length)];
      pick.scrollIntoView({ behavior: "smooth", block: "center" });
      pick.classList.add("gift-highlight");
      window.setTimeout(function () { pick.classList.remove("gift-highlight"); }, 2400);
    });
    heading.parentNode.insertBefore(gift, heading.nextSibling);
  }
})();
