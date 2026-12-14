(() => {
  if (document.querySelector("[data-command-deck]")) return;

  const commands = [
    { group: "NAVIGATE", title: "Home feed", detail: "The latest build notes", icon: "⌂", href: "./index.html", keys: "home feed posts" },
    { group: "NAVIGATE", title: "Explore", detail: "Ideas, notes, and research", icon: "◈", href: "./explore.html", keys: "notes research ideas" },
    { group: "NAVIGATE", title: "Projects", detail: "The things I'm building", icon: "▦", href: "./projects.html", keys: "work builds portfolio" },
    { group: "NAVIGATE", title: "About", detail: "The person behind the work", icon: "◎", href: "./about.html", keys: "profile bio" },
    { group: "NAVIGATE", title: "Contact", detail: "Start a conversation", icon: "↗︎", href: "./contact.html", keys: "message email" },
    { group: "OPEN", title: "GitHub", detail: "Source code and experiments", icon: "⌘", href: "https://github.com/Allhaildahking", external: true, keys: "repositories code" },
    { group: "OPEN", title: "X / Twitter", detail: "Find me on X", icon: "𝕏", href: "https://x.com/allhaildahking", external: true, keys: "social twitter" },
    { group: "OPEN", title: "AI Council repository", detail: "Main build · multi-model collaboration", icon: "✳", href: "https://github.com/Allhaildahking/Ai-Council-", external: true, keys: "ai council models" },
    { group: "OPEN", title: "Market Radar", detail: "Market intelligence workspace", icon: "⌁", href: "https://github.com/Allhaildahking/Market-Radar-", external: true, keys: "markets crypto finance" },
    { group: "ACTION", title: "Search this site", detail: "Find projects, posts, and notes", icon: "⌕", action: "search", keys: "find lookup" },
    { group: "ACTION", title: "Back to the top", detail: "Return to the beginning of this page", icon: "↑", action: "top", keys: "scroll up" },
    { group: "ACTION", title: "Copy email address", detail: "destinygrowrich@gmail.com", icon: "✉", action: "email", keys: "copy email address" }
  ];

  const root = document.createElement("div");
  root.dataset.commandDeck = "";
  root.className = "command-deck";
  root.innerHTML = '<div class="command-backdrop" data-close></div><section class="command-panel" role="dialog" aria-modal="true" aria-label="Command deck"><div class="command-topline"><span class="command-mark">A</span><span>COMMAND DECK <small> / ALLHAILDAHKING</small></span><button class="command-close" type="button" aria-label="Close command deck" data-close>ESC</button></div><div class="command-search-wrap"><span aria-hidden="true">⌕</span><input class="command-search" type="search" placeholder="Where do you want to go?" autocomplete="off" aria-label="Search commands"><kbd>ESC</kbd></div><div class="command-results" role="listbox" aria-label="Available commands"></div><footer class="command-footer"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Open</span><span><kbd>ESC</kbd> Close</span></footer></section>';
  document.body.append(root);

  const mobileBrand = document.querySelector(".mobile-top .brand");
  const mobileBrandMark = mobileBrand?.querySelector(".brand-mark");
  if (mobileBrand && mobileBrandMark) {
    let holdTimer;
    let deckOpenedByHold = false;
    mobileBrand.title = "Tap for Home · hold for Command Deck";
    const cue = document.createElement("span");
    cue.className = "hold-a-cue";
    cue.textContent = "HOLD";
    cue.setAttribute("aria-hidden", "true");
    mobileBrand.append(cue);
    mobileBrand.setAttribute("aria-label", "Home. Press and hold to open Command Deck");
    mobileBrand.addEventListener("pointerdown", () => {
      deckOpenedByHold = false;
      holdTimer = window.setTimeout(() => {
        deckOpenedByHold = true;
        open();
      }, 550);
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(type => {
      mobileBrand.addEventListener(type, () => window.clearTimeout(holdTimer));
    });
    mobileBrand.addEventListener("click", event => {
      if (!deckOpenedByHold) return;
      event.preventDefault();
      event.stopPropagation();
      deckOpenedByHold = false;
    });
    mobileBrand.addEventListener("contextmenu", event => event.preventDefault());
  }

  const input = root.querySelector(".command-search");
  const results = root.querySelector(".command-results");
  let visible = [];
  let active = 0;
  let previousFocus = null;

  const close = () => {
    root.classList.remove("is-open");
    document.body.classList.remove("command-deck-open");
    if (previousFocus && previousFocus.isConnected) previousFocus.focus();
  };
  const run = (item) => {
    if (item.href) {
      if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
      else window.location.href = item.href;
    } else if (item.action === "search") {
      window.location.href = "./search.html";
    } else if (item.action === "top") {
      close();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (item.action === "email") {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText("destinygrowrich@gmail.com").then(() => {
          const button = results.querySelector(".command-row[aria-selected='true'] .command-detail");
          if (button) button.textContent = "Copied to clipboard";
        }).catch(() => { window.location.href = "mailto:destinygrowrich@gmail.com"; });
      } else window.location.href = "mailto:destinygrowrich@gmail.com";
    }
    if (item.href || item.action !== "email") close();
  };

  const fuzzyMatch = (value, query) => {\n    if (!query) return true;\n    const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, "");\n    const haystack = normalize(value), needle = normalize(query);\n    if (!needle) return true;\n    if (haystack.includes(needle)) return true;\n    let cursor = 0;\n    for (const character of needle) { cursor = haystack.indexOf(character, cursor); if (cursor < 0) return false; cursor++; }\n    return true;\n  };\n\n  const render = () => {
    const q = input.value.trim().toLowerCase();
    visible = commands.filter(item => (item.title + " " + item.detail + " " + item.group + " " + item.keys).toLowerCase().includes(q));
    active = Math.min(active, Math.max(0, visible.length - 1));
    results.replaceChildren();
    if (!visible.length) {
      const empty = document.createElement("div");
      empty.className = "command-empty";
      empty.textContent = "No matching commands. Try a different search.";
      results.append(empty);
      return;
    }
    let group = "";
    visible.forEach((item, index) => {
      if (item.group !== group) {
        group = item.group;
        const heading = document.createElement("div");
        heading.className = "command-group";
        heading.textContent = group;
        results.append(heading);
      }
      const row = document.createElement("button");
      row.type = "button";
      row.className = "command-row";
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", String(index === active));
      const icon = document.createElement("span");
      icon.className = "command-row-icon";
      icon.textContent = item.icon;
      const copy = document.createElement("span");
      copy.className = "command-copy";
      const title = document.createElement("strong");
      title.textContent = item.title;
      const detail = document.createElement("small");
      detail.className = "command-detail";
      detail.textContent = item.detail;
      copy.append(title, detail);
      const arrow = document.createElement("span");
      arrow.className = "command-arrow";
      arrow.textContent = item.external ? "↗︎" : "↵︎";
      row.append(icon, copy, arrow);
      row.addEventListener("mouseenter", () => { active = index; updateActive(); });
      row.addEventListener("click", () => run(item));
      results.append(row);
    });
  };

  const updateActive = () => {
    results.querySelectorAll(".command-row").forEach((row, index) => {
      row.setAttribute("aria-selected", String(index === active));
      if (index === active) row.scrollIntoView({ block: "nearest" });
    });
  };
  const open = () => {
    previousFocus = document.activeElement;
    root.classList.add("is-open");
    document.body.classList.add("command-deck-open");
    input.value = "";
    render();
    requestAnimationFrame(() => input.focus());
  };

  root.addEventListener("click", event => {
    if (event.target.closest("[data-close]")) close();
  });
  input.addEventListener("input", () => { active = 0; render(); });
  input.addEventListener("keydown", event => {
    if (event.key === "ArrowDown") { event.preventDefault(); active = Math.min(active + 1, visible.length - 1); updateActive(); }
    if (event.key === "ArrowUp") { event.preventDefault(); active = Math.max(active - 1, 0); updateActive(); }
    if (event.key === "Enter" && visible[active]) { event.preventDefault(); run(visible[active]); }
  });
  document.addEventListener("keydown", event => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "") || document.activeElement?.isContentEditable;
    if ((event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) || (event.key === "/" && !typing)) {
      event.preventDefault();
      if (!root.classList.contains("is-open")) open();
    }
    if (event.key === "Escape" && root.classList.contains("is-open")) close();
  });

  document.querySelectorAll(".search-box").forEach(box => {
    const hint = document.createElement("span");
    hint.className = "command-shortcut";
    hint.textContent = "⌘ K";
    hint.setAttribute("aria-hidden", "true");
    box.append(hint);
    box.addEventListener("click", event => {
      if (event.target.closest("input")) return;
      open();
    });
  });
})();
