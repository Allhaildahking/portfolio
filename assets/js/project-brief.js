(() => {
  const form = document.querySelector("#project-brief-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const values = Object.fromEntries(new FormData(form).entries());
    const lines = [
      "New project enquiry",
      "",
      "Name: " + values.name.trim(),
      "Email: " + values.email.trim(),
      "Business / website: " + (values.business.trim() || "Not provided"),
      "Service: " + values.service,
      "Budget: " + (values.budget || "Not specified"),
      "Timeline: " + (values.timeline || "Flexible"),
      "",
      "Project details:",
      values.details.trim()
    ];
    const subject = "Project enquiry — " + values.service;
    const url = "mailto:destinygrowrich@gmail.com?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));

    const status = document.querySelector("#project-brief-status");
    if (status) status.textContent = "Opening your email app. Review the draft and send it when ready.";
    window.location.href = url;
  });
})();
