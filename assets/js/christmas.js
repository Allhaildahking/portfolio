(function () {
  "use strict";
  var PROJECTS = [
    { id: "ai-council", name: "AI Council", cat: "AI", stage: "Live prototype", blurb: "A multi-model collaboration workspace where up to five configured AI providers contribute to streamed, multi-round discussions, with moderator summaries and local session history.", stack: ["Next.js", "TypeScript", "FastAPI"], live: "https://ai-council-web-a46k.onrender.com", src: "https://github.com/Allhaildahking/Ai-Council-" },
    { id: "mars", name: "M.A.R.S.", cat: "AI", stage: "In development", blurb: "A modular AI assistant with web and voice interfaces, permission-checked tools, read-only research and approval-gated task-plan drafting.", stack: ["Python", "FastAPI", "Voice"], live: "https://mars-alchemist17.vercel.app", src: "https://github.com/Allhaildahking/M.A.R.S" },
    { id: "market-radar", name: "Market Radar", cat: "Markets", stage: "In development", blurb: "A market-monitoring workspace for news, macro events and selected crypto activity, with source health checks and optional Telegram alerts. Not a licensed newswire or trading terminal.", stack: ["Python", "Market data", "Telegram"], live: "https://market-radar-web.onrender.com", src: "https://github.com/Allhaildahking/Market-Radar-" },
    { id: "trade-oracle", name: "Trade-Oracle", cat: "Trading", stage: "In progress", blurb: "A trading platform project.", stack: ["Trading"], live: "", src: "https://github.com/Allhaildahking/Trade-Oracle" },
    { id: "savore", name: "SAVORÉ", cat: "Web", stage: "Portfolio demo", blurb: "A premium restaurant website concept with a cinematic scroll, built to show what a restaurant client could get.", stack: ["React", "TypeScript"], live: "https://allhaildahking.github.io/savore-restaurant/", src: "https://github.com/Allhaildahking/savore-restaurant" },
    { id: "bidpulse", name: "BidPulse", cat: "Web", stage: "In progress", blurb: "A SAM.gov opportunities platform.", stack: ["SAM.gov"], live: "", src: "https://github.com/Allhaildahking" }
  ];
  var PAGES = [
    { title: "Projects", url: "projects.html", text: "Six builds, some live, some in the workshop" },
    { title: "Field notes", url: "explore.html", text: "Architecture, build logs and lessons learned" },
    { title: "About", url: "about.html", text: "Who I am, how I work and what I am good at" },
    { title: "Contact", url: "contact.html", text: "Start a website, web app or AI tool project" }
  ];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* Countdown to New Year */
  var NY = new Date(2027, 0, 1, 0, 0, 0, 0);
  function countdown() {
    var ms = NY - new Date();
    var txt = ms <= 0 ? "Happy New Year 🎆" : Math.floor(ms / 864e5) + "d " + (Math.floor(ms / 36e5) % 24) + "h " + (Math.floor(ms / 6e4) % 60) + "m until 2027";
    $$("[data-countdown]").forEach(function (el) { el.textContent = txt; });
  }
  countdown();
  setInterval(countdown, 30000);

  /* Snowfall with a visible on/off switch */
  var snowBox = document.createElement("div");
  snowBox.className = "snow";
  snowBox.setAttribute("aria-hidden", "true");
  if (!reduce) {
    for (var i = 0; i < 28; i++) {
      var f = document.createElement("i");
      f.textContent = "❄";
      f.style.left = (Math.random() * 100).toFixed(1) + "%";
      f.style.fontSize = (8 + Math.random() * 10).toFixed(0) + "px";
      f.style.animationDuration = (9 + Math.random() * 12).toFixed(1) + "s";
      f.style.animationDelay = (-Math.random() * 14).toFixed(1) + "s";
      snowBox.appendChild(f);
    }
  }
  var snowOn = get("snow") !== "off";
  if (!snowOn) snowBox.classList.add("off");
  document.body.appendChild(snowBox);
  function paintSnow() {
    $$("[data-snow]").forEach(function (b) {
      b.textContent = snowOn ? "❄ Snow: on" : "❄ Snow: off";
      b.setAttribute("aria-pressed", String(snowOn));
    });
  }
  $$("[data-snow]").forEach(function (b) {
    b.addEventListener("click", function () {
      snowOn = !snowOn;
      put("snow", snowOn ? "on" : "off");
      snowBox.classList.toggle("off", !snowOn);
      paintSnow();
    });
  });
  paintSnow();

  /* Ornament tree: tap to hang an ornament, kept per browser */
  var tree = $("[data-tree]");
  if (tree) {
    var COLORS = ["#d42a2a", "#f5c451", "#2fa35a", "#ffffff"];
    var saved = [];
    try { saved = JSON.parse(get("ornaments") || "[]"); } catch (e) { saved = []; }
    var hint = $("[data-tree-hint]");
    function drawDot(o) {
      var d = document.createElement("span");
      d.className = "dot";
      d.style.left = o.x + "%";
      d.style.top = o.y + "%";
      d.style.background = o.c;
      d.style.color = o.c;
      tree.appendChild(d);
    }
    function paintHint() {
      if (!hint) return;
      var n = saved.length;
      hint.textContent = n ? "You have hung " + n + " ornament" + (n === 1 ? "" : "s") + " 🎄 tap to add more" : "Tap the tree to hang an ornament 🎄";
    }
    saved.forEach(drawDot);
    paintHint();
    tree.addEventListener("click", function (ev) {
      var r = tree.getBoundingClientRect();
      var o = { x: +(((ev.clientX - r.left) / r.width) * 100).toFixed(1), y: +(((ev.clientY - r.top) / r.height) * 100).toFixed(1), c: COLORS[saved.length % COLORS.length] };
      saved.push(o);
      if (saved.length > 60) saved = saved.slice(-60);
      drawDot(o);
      put("ornaments", JSON.stringify(saved));
      paintHint();
    });
  }

  /* Type "merry" or "noel" outside a form field for confetti */
  function confetti() {
    if (reduce) return;
    var box = document.createElement("div");
    box.className = "confetti";
    box.setAttribute("aria-hidden", "true");
    var cols = ["#d42a2a", "#f5c451", "#2fa35a", "#ffffff"];
    for (var i = 0; i < 80; i++) {
      var p = document.createElement("i");
      p.style.left = (Math.random() * 100).toFixed(1) + "%";
      p.style.background = cols[i % cols.length];
      p.style.animationDelay = (Math.random() * 0.5).toFixed(2) + "s";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3500);
  }
  var typed = "";
  document.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || !ev.key || ev.key.length !== 1) return;
    if (/INPUT|TEXTAREA|SELECT/.test((ev.target && ev.target.tagName) || "")) return;
    typed = (typed + ev.key.toLowerCase()).slice(-8);
    if (/merry$|noel$/.test(typed)) { typed = ""; confetti(); }
  });

  /* Project cards */
  function card(p) {
    return '<article class="card lift" id="' + esc(p.id) + '"><p class="stage">' + esc(p.stage) + '</p><h3>' + esc(p.name) + '</h3><p>' + esc(p.blurb) + '</p><div>' +
      p.stack.map(function (s) { return '<span class="tag">' + esc(s) + "</span>"; }).join("") + '</div><div class="links">' +
      (p.live ? '<a href="' + esc(p.live) + '" target="_blank" rel="noopener">Live build ↗</a>' : "") +
      '<a href="' + esc(p.src) + '" target="_blank" rel="noopener">Source ↗</a></div></article>';
  }
  var featured = $("[data-featured]");
  if (featured) featured.innerHTML = PROJECTS.slice(0, 3).map(card).join("");

  var grid = $("[data-projects]");
  if (grid) {
    var cats = ["All", "AI", "Markets", "Web", "Trading"];
    var current = "All";
    var bar = $("[data-filters]");
    function paint() {
      var list = PROJECTS.filter(function (p) { return current === "All" || p.cat === current; });
      grid.innerHTML = list.map(card).join("");
      $$("button", bar).forEach(function (b) { b.setAttribute("aria-pressed", String(b.textContent === current)); });
    }
    bar.innerHTML = cats.map(function (c) { return '<button type="button">' + c + "</button>"; }).join("");
    bar.addEventListener("click", function (ev) {
      if (ev.target.tagName !== "BUTTON") return;
      current = ev.target.textContent;
      paint();
    });
    paint();
    var gift = $("[data-gift]");
    if (gift) gift.addEventListener("click", function () {
      var cards = $$(".card", grid);
      if (!cards.length) return;
      var pick = cards[Math.floor(Math.random() * cards.length)];
      pick.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      pick.classList.add("highlight");
      setTimeout(function () { pick.classList.remove("highlight"); }, 2400);
    });
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(function () { target.scrollIntoView({ block: "center" }); }, 50);
    }
  }

  /* Search */
  var input = $("[data-search]"), results = $("[data-results]");
  if (input && results) {
    var items = PAGES.concat(PROJECTS.map(function (p) { return { title: p.name, url: "projects.html#" + p.id, text: p.blurb + " " + p.stack.join(" ") + " " + p.cat }; }));
    var draw = function () {
      var q = input.value.trim().toLowerCase();
      if (!q) { results.innerHTML = '<p class="muted">Type something to search projects and pages.</p>'; return; }
      var hits = items.filter(function (it) { return (it.title + " " + it.text).toLowerCase().indexOf(q) !== -1; });
      results.innerHTML = hits.length
        ? hits.map(function (h) { return '<a class="card lift" href="' + esc(h.url) + '"><h3>' + esc(h.title) + "</h3><p>" + esc(h.text) + "</p></a>"; }).join("")
        : '<p class="muted">Nothing matches that yet. Try "AI", "market" or "web".</p>';
    };
    input.addEventListener("input", draw);
    var preset = new URLSearchParams(location.search).get("q");
    if (preset) input.value = preset;
    draw();
  }

  /* Santa list: builds an email, nothing is stored */
  var form = $("[data-santa]");
  if (form) form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var fd = new FormData(form);
    var wants = fd.getAll("want");
    var body = "Hi Destiny,\n\nMy Santa list:\n" + (wants.length ? wants.map(function (w) { return "- " + w; }).join("\n") : "- (not sure yet)") +
      "\n\nName: " + (fd.get("name") || "") + "\nEmail: " + (fd.get("email") || "") + "\n\nNote:\n" + (fd.get("note") || "") + "\n";
    window.location.href = "mailto:destinygrowrich@gmail.com?subject=" + encodeURIComponent("My Santa list: website project") + "&body=" + encodeURIComponent(body);
    var ok = $("[data-santa-ok]");
    if (ok) ok.hidden = false;
  });
})();
