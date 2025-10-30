document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  // Toggle menu
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    links.classList.toggle("show");
  });

  // Smooth scroll
  document.addEventListener("scroll", () => {
  const skills = document.querySelectorAll(".skill-card");
  skills.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
});


  // Contact form (demo)
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you! Message sent successfully (demo only).");
    form.reset();
  });
});
