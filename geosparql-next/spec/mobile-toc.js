document.addEventListener("DOMContentLoaded", function () {
  // Find Metanorma's ToC container across different OGC template versions
  const toc =
    document.getElementById("toc") ||
    document.querySelector("nav#toc") ||
    document.querySelector(".toc") ||
    document.querySelector("[id*='toc']");

  // Create the sticky toggle button at the very top of <body>
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "mobile-toc-toggle";
  toggleBtn.type = "button";
  toggleBtn.setAttribute("aria-expanded", "false");
  toggleBtn.innerHTML =
    '<span>☰ Table of Contents</span><span class="toc-arrow">▼</span>';

  document.body.insertBefore(toggleBtn, document.body.firstChild);

  if (!toc) {
    toggleBtn.style.display = "none";
    return;
  }

  // Toggle drawer open/closed
  toggleBtn.addEventListener("click", function () {
    const isOpen = toc.classList.toggle("is-open");
    toggleBtn.classList.toggle("active", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Auto-close drawer when tapping any link inside the ToC
  toc.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 768) {
        toc.classList.remove("is-open");
        toggleBtn.classList.remove("active");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  });
});
