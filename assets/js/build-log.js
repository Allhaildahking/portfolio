(() => {
  const controls = document.querySelector(".build-log-controls");
  const feed = document.querySelector("#feed");
  if (!controls || !feed) return;

  const filters = [...controls.querySelectorAll("[data-log-filter]")];
  const entries = [...feed.querySelectorAll(".post[data-project]")];
  const count = controls.querySelector("#build-log-count");
  const apply = (filter) => {
    let visible = 0;
    entries.forEach((entry) => {
      const matches = filter === "all" || entry.dataset.project === filter;
      entry.hidden = !matches;
      if (matches) visible += 1;
    });
    filters.forEach((button) => {
      const active = button.dataset.logFilter === filter;
      button.setAttribute("aria-pressed", String(active));
    });
    if (count) count.textContent = `${visible} ${visible === 1 ? "entry" : "entries"}`;
  };

  filters.forEach((button) => {
    button.addEventListener("click", () => apply(button.dataset.logFilter));
  });
  apply("all");
})();