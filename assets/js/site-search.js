(() => {
  const inputs = [document.querySelector("#site-search"), document.querySelector("#side-search")].filter(Boolean);
  inputs.forEach((input) => {
    input.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      const query = input.value.trim();
      if (!query) return;
      window.location.href = "./search.html?q=" + encodeURIComponent(query);
    });
  });

  // Load social interactions only where feed posts exist.
  // Search, profile, projects, and contact pages avoid unnecessary requests.
  if (!document.querySelector(".feed > .post")) return;

  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "./assets/css/interactions.css?v=20261211";
  document.head.append(stylesheet);

  const config = document.createElement("script");
  config.src = "./assets/js/supabase-config.js?v=20261211";
  config.onload = () => import("./interactions.js?v=20261211").catch(() => {});
  document.head.append(config);
})();
