const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link, .nav-contact");
const sections = document.querySelectorAll("main section[id]");
const skillsSection = document.querySelector("#skills");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

document.querySelector("#current-year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("is-open", !isExpanded);
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  });
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"], .nav-contact[href="#${entry.target.id}"]`);
        if (!activeLink) return;
        navItems.forEach((link) => link.classList.toggle("is-active", link === activeLink));
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );
  sections.forEach((section) => sectionObserver.observe(section));

  const skillsObserver = new IntersectionObserver(
    ([entry], observer) => {
      if (!entry.isIntersecting) return;
      skillsSection.classList.add("is-visible");
      observer.disconnect();
    },
    { threshold: 0.2 },
  );
  skillsObserver.observe(skillsSection);
} else {
  skillsSection.classList.add("is-visible");
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = contactForm.elements.email;
  const email = emailInput.value.trim();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  emailInput.setCustomValidity(isValidEmail || email.length === 0 ? "" : "Enter a valid email address.");
  if (!contactForm.reportValidity()) {
    formStatus.textContent = "";
    return;
  }

  const name = contactForm.elements.name.value.trim();
  const message = contactForm.elements.message.value.trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  formStatus.textContent = "Opening your email app with the message ready to send.";
  window.location.href = `mailto:hello@alexmorgan.design?subject=${subject}&body=${body}`;
});

contactForm.elements.email.addEventListener("input", (event) => {
  event.currentTarget.setCustomValidity("");
});
