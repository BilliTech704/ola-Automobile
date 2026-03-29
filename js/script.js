console.log("Ola Automobile site running");

const pageMap = {
  home: "index.html",
  about: "about.html",
  services: "services.html",
  contact: "contact.html",
};

const currentPage = document.body.dataset.page;
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {
  if (link.getAttribute("href") === pageMap[currentPage]) {
    link.classList.add("active");
  }
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealItems.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      formStatus.textContent = "Please complete all required fields before sending.";
      return;
    }

    const name = contactForm.elements.namedItem("name");
    const customerName = name && "value" in name ? name.value.trim() : "there";

    formStatus.textContent = `Thanks, ${customerName || "there"}! Your message has been captured. We will reach out shortly.`;
    contactForm.reset();
  });
}

