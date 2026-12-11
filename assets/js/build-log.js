(() => {
  const controls = document.querySelector(".build-log-controls");
  const feed = document.querySelector("#feed");
  if (!controls || !feed) return;
  const filters = [...controls.querySelectorAll("[data-log-filter]")];
  const entries = [...feed.querySelectorAll(".post[data-project]")];
  const count = controls.querySelector("#build-log-count");
  const search = controls.querySelector("#build-log-search");
  const tagInput = controls.querySelector("#build-log-tag");
  const statusSelect = controls.querySelector("#build-log-status");
  const params = new URLSearchParams(location.search);
  const state = {
    project: params.get("project") || "all",
    status: params.get("status") || "all",
    tag: params.get("tag") || "",
    q: params.get("q") || ""
  };
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const fuzzyMatch = (haystack, query) => {
    const q = normalize(query);
    if (!q) return true;
    const text = normalize(haystack);
    if (text.includes(q)) return true;
    let cursor = 0;
    for (const char of q) {
      cursor = text.indexOf(char, cursor);
      if (cursor < 0) return false;
      cursor++;
    }
    return true;
  };
  const entryStatus = entry => {
    if (entry.querySelector(".build-state.post-mortem")) return "post-mortem";
    if (entry.querySelector(".build-state.shipped")) return "shipped";
    if (entry.querySelector(".build-state.progress")) return "in-progress";
    return "unlabeled";
  };
  const syncUrl = () => {
    const next = new URLSearchParams();
    if (state.project !== "all") next.set("project", state.project);
    if (state.status !== "all") next.set("status", state.status);
    if (state.tag) next.set("tag", state.tag.replace(/^#/, ""));
    if (state.q) next.set("q", state.q);
    const query = next.toString();
    history.replaceState(null, "", location.pathname + (query ? "?" + query : "") + location.hash);
  };
  const apply = (updateUrl = true) => {
    let visible = 0;
    entries.forEach(entry => {
      const tags = [...entry.querySelectorAll(".post-tags")].map(node => node.textContent).join(" ");
      const content = entry.textContent;
      const matches = (state.project === "all" || entry.dataset.project === state.project)
        && (state.status === "all" || entryStatus(entry) === state.status)
        && (!state.tag || fuzzyMatch(tags, state.tag.replace(/^#/, "")))
        && fuzzyMatch(content, state.q);
      entry.hidden = !matches;
      if (matches) visible++;
    });
    filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.logFilter === state.project)));
    if (count) count.textContent = visible + " " + (visible === 1 ? "entry" : "entries");
    if (search && search.value !== state.q) search.value = state.q;
    if (tagInput && tagInput.value !== state.tag) tagInput.value = state.tag;
    if (statusSelect && statusSelect.value !== state.status) statusSelect.value = state.status;
    if (updateUrl) syncUrl();
  };
  filters.forEach(button => button.addEventListener("click", () => { state.project = button.dataset.logFilter; apply(); }));
  search?.addEventListener("input", () => { state.q = search.value.trim(); apply(); });
  tagInput?.addEventListener("input", () => { state.tag = tagInput.value.trim(); apply(); });
  statusSelect?.addEventListener("change", () => { state.status = statusSelect.value; apply(); });
  window.addEventListener("popstate", () => {
    const p = new URLSearchParams(location.search);
    state.project = p.get("project") || "all";
    state.status = p.get("status") || "all";
    state.tag = p.get("tag") || "";
    state.q = p.get("q") || "";
    apply(false);
  });
  apply(false);

  const copyButton = document.querySelector("#copy-project-scope");
  const copyStatus = document.querySelector("#scope-copy-status");
  copyButton?.addEventListener("click", async () => {
    const scope = "Project scope: AI systems, data pipelines, and web applications. Interested in engineering collaborations and scoped builds. Contact: destinygrowrich@gmail.com";
    try {
      await navigator.clipboard.writeText(scope);
      if (copyStatus) copyStatus.textContent = "Scope copied";
    } catch {
      if (copyStatus) copyStatus.textContent = "Clipboard unavailable. Email: destinygrowrich@gmail.com";
    }
  });
})();