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
    const url = "https://wa.me/2349041820959?text=" + encodeURIComponent(subject + "\n\n" + lines.join("\n"));

    const status = document.querySelector("#project-brief-status");
    if (status) status.textContent = "Opening WhatsApp with your project brief. Review the message and send it when ready.";
    window.location.href = url;
  });
})();
