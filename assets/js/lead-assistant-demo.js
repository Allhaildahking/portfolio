(() => {
  const selections = { service: "", timeline: "", budget: "" };
  const panels = [...document.querySelectorAll("[data-question]")];
  const summary = document.querySelector("#demo-summary");
  const summaryText = document.querySelector("#demo-summary-text");
  const finish = document.querySelector("#demo-finish");
  const reset = document.querySelector("#demo-reset");

  document.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.dataset.group;
      const current = panels.findIndex((panel) => panel.dataset.question === group);
      selections[group] = button.dataset.choice;
      document.querySelectorAll('[data-group="' + group + '"]').forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });

      // Changing an earlier answer clears later answers so the summary stays consistent.
      panels.slice(current + 1).forEach((panel) => {
        const laterGroup = panel.dataset.question;
        selections[laterGroup] = "";
        panel.querySelectorAll("[data-choice]").forEach((item) => item.setAttribute("aria-pressed", "false"));
        panel.hidden = true;
      });
      const nextPanel = panels[current + 1];
      if (nextPanel) nextPanel.hidden = false;
      summary.classList.remove("is-visible");
      summary.setAttribute("aria-hidden", "true");

      if (Object.values(selections).every(Boolean)) {
        const result = [
          "Service: " + selections.service,
          "Timeline: " + selections.timeline,
          "Budget: " + selections.budget
        ];
        summaryText.textContent = result.join(" · ");
        summary.classList.add("is-visible");
        summary.setAttribute("aria-hidden", "false");
        finish.href = "mailto:destinygrowrich@gmail.com?subject=" +
          encodeURIComponent("Website / AI project enquiry") +
          "&body=" + encodeURIComponent("I'm interested in discussing a project.\n\n" + result.join("\n"));
      }
    });
  });

  reset.addEventListener("click", () => {
    Object.keys(selections).forEach((key) => { selections[key] = ""; });
    document.querySelectorAll("[data-choice]").forEach((button) => button.setAttribute("aria-pressed", "false"));
    panels.forEach((panel, index) => { panel.hidden = index > 0; });
    summary.classList.remove("is-visible");
    summary.setAttribute("aria-hidden", "true");
  });
})();
