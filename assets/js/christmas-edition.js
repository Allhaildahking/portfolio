/* Seasonal layer: active Dec 25, 2026 through Jan 3, 2027 in visitor local time. */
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

  var intro = document.querySelector(".home-intro");
  if (intro) {
    var kicker = document.createElement("div");
    kicker.className = "holiday-kicker";
    kicker.innerHTML = '<span class="holiday-star" aria-hidden="true">✦</span><span>MERRY CHRISTMAS · SEASON OF BUILDING</span>';
    intro.insertBefore(kicker, intro.firstChild);
    /* Audio is opt-in: no unexpected sound on page load. */
    if ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window) {
      var soundButton = document.createElement("button");
      soundButton.className = "holiday-santa-toggle";
      soundButton.type = "button";
      soundButton.setAttribute("aria-pressed", "false");
      soundButton.textContent = "🔔 Enable Santa sounds";
      kicker.appendChild(soundButton);
      var enabled = false, timer = null;
      function scheduleGreeting() {
        if (!enabled) return;
        timer = window.setTimeout(function () {
          if (enabled && !document.hidden) {
            var greeting = new SpeechSynthesisUtterance("Ho, ho, ho! Merry Christmas!");
            greeting.lang = "en-US"; greeting.rate = 0.78; greeting.pitch = 0.72; greeting.volume = 0.72;
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(greeting);
          }
          scheduleGreeting();
        }, 120000 + Math.floor(Math.random() * 120000));
      }
      soundButton.addEventListener("click", function () {
        enabled = !enabled;
        soundButton.setAttribute("aria-pressed", String(enabled));
        soundButton.textContent = enabled ? "🔕 Santa sounds on · tap to mute" : "🔔 Enable Santa sounds";
        window.clearTimeout(timer);
        window.speechSynthesis.cancel();
        if (enabled) {
          var first = new SpeechSynthesisUtterance("Ho, ho, ho! Merry Christmas!");
          first.lang = "en-US"; first.rate = 0.78; first.pitch = 0.72; first.volume = 0.72;
          window.speechSynthesis.speak(first);
          scheduleGreeting();
        }
      });
    }
  }
  var footer = document.querySelector(".timeline-footer");
  if (footer && !document.querySelector(".holiday-banner")) {
    var banner = document.createElement("section");
    banner.className = "holiday-banner";
    banner.setAttribute("aria-label", "Christmas greeting");
    banner.innerHTML = '<strong>Wishing you and your family a <span class="holiday-script">Merry Christmas!</span></strong><span>May this season bring peace, fresh ideas, and greater things ahead. · EXPECT GREATNESS</span>';
    footer.parentNode.insertBefore(banner, footer);
  }
})();
