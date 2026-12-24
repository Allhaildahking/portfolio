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
  document.body.appendChild(snow);

  /* Browser audio requires a user gesture. Sound is enabled by default; no visible toggle. */
  var santa = new Audio("https://elevenlabsusercontent.com/database/workspace/708df10d935a4501a9011414901d8d4a/content_generation/wES0vvYVzrzFrPXrfaP0/Wy8iHMJFa6It3bXPtlFQ/content.mp3?Expires=1798246800&KeyName=assets-cdn-key-1&Signature=Lgk9he4vaFXx3N_aqHw7me7Kb7w=");
  santa.preload = "auto";
  santa.volume = 0.72;
  var started = false;
  var timer = null;

  function scheduleGreeting() {
    window.clearTimeout(timer);
    if (document.hidden) return;
    var delay = 120000 + Math.floor(Math.random() * 480001);
    timer = window.setTimeout(function () {
      if (document.hidden) {
        scheduleGreeting();
        return;
      }
      santa.currentTime = 0;
      var playback = santa.play();
      if (playback && typeof playback.catch === "function") playback.catch(function () {});
      scheduleGreeting();
    }, delay);
  }

  function activateSound() {
    if (started) return;
    started = true;
    scheduleGreeting();
    document.removeEventListener("pointerdown", activateSound);
    document.removeEventListener("keydown", activateSound);
    document.removeEventListener("touchstart", activateSound);
  }

  document.addEventListener("pointerdown", activateSound, { once: true, passive: true });
  document.addEventListener("keydown", activateSound, { once: true });
  document.addEventListener("touchstart", activateSound, { once: true, passive: true });
  document.addEventListener("visibilitychange", function () {
    if (!started) return;
    if (document.hidden) window.clearTimeout(timer);
    else scheduleGreeting();
  });

  var footer = document.querySelector(".timeline-footer");
  if (footer && !document.querySelector(".holiday-banner") && !document.querySelector(".christmas-closing")) {
    var banner = document.createElement("section");
    banner.className = "holiday-banner";
    banner.setAttribute("aria-label", "Christmas greeting");
    banner.innerHTML = '<strong>Wishing you and your family a <span class="holiday-script">Merry Christmas!</span></strong><span>May this season bring peace, fresh ideas, and greater things ahead. · EXPECT GREATNESS</span>';
    footer.parentNode.insertBefore(banner, footer);
  }
})();