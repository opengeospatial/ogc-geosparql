document.addEventListener("DOMContentLoaded", function () {
  const toc = document.getElementById("toc");
  if (!toc) return;

  // 1. Create the toggle button
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "mobile-toc-toggle";
  toggleBtn.type = "button";
  toggleBtn.setAttribute("aria-expanded", "false");
  toggleBtn.setAttribute("aria-controls", "toc");
  toggleBtn.innerHTML = '<span>☰ Table of Contents</span><span class="toc-arrow">▼</span>';

  // 2. Insert button right before #toc
  toc.parentNode.insertBefore(toggleBtn, toc);

  // 3. Toggle drawer state on click
  toggleBtn.addEventListener("click", function () {
    const isOpen = toc.classList.toggle("is-open");
    toggleBtn.classList.toggle("active", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // 4. Auto-close drawer when a ToC link is tapped on mobile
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
