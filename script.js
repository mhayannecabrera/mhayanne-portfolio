document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      // Only handle internal links (#section)
      if (targetId && targetId.startsWith("#")) {
        e.preventDefault();

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }

        closeNavbar();
      }
    });
  });

  const toggler = document.querySelector(".navbar-toggler");
  const navbarMenu = document.getElementById("mainNav");

  if (toggler && navbarMenu) {
    toggler.addEventListener("click", function () {
      navbarMenu.classList.toggle("show");
    });
  }

  function closeNavbar() {
    const navbarMenu = document.getElementById("mainNav");
    if (navbarMenu) {
      navbarMenu.classList.remove("show");
    }
  }

  const form = document.querySelector("#contact form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = form.querySelector('input[type="text"]').value.trim();
      const email = form.querySelector('input[type="email"]').value.trim();
      const message = form.querySelector("textarea").value.trim();

      if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
      }

      alert("Message sent successfully!");
      form.reset();
    });
  }
});
