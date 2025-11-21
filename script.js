// BMW Premium Website - JavaScript
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
    }
  });
});

const modal = document.getElementById("imageModal");
const modalImage = document.querySelector(".modal-image");
const modalCaption = document.querySelector(".modal-caption");
const closeBtn = document.querySelector(".close");
const vehicleCards = document.querySelectorAll(".vehicle-card");

vehicleCards.forEach((card) => {
  card.addEventListener("click", function () {
    const img = this.querySelector("img");
    const title = this.querySelector("h3").textContent;
    const badge = this.querySelector(".vehicle-badge").textContent;
    if (img) {
      modal.style.display = "flex";
      modalImage.src = img.src;
      modalCaption.textContent = `${title} - ${badge}`;
      document.body.style.overflow = "hidden";
    }
  });
});

function closeModal() {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.style.display === "flex") closeModal();
});

function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed; top: 30px; right: 30px;
        background: linear-gradient(135deg, #c49f2f, #e8c547);
        color: white; padding: 1.2rem 2rem;
        border-radius: 8px; box-shadow: 0 10px 40px rgba(196, 159, 47, 0.3);
        font-weight: 600; z-index: 3000;
        animation: slideInNotif 0.4s ease-out;
        max-width: 350px;
    `;
  notification.textContent = message;
  document.body.appendChild(notification);
  setTimeout(() => {
    notification.style.animation = "slideOutNotif 0.4s ease-out";
    setTimeout(() => document.body.removeChild(notification), 400);
  }, 3500);
}

document
  .querySelectorAll(".cta-button, .learn-more-btn, .secondary-button")
  .forEach((btn) => {
    btn.addEventListener("click", function () {
      if (
        this.textContent.includes("Explore") ||
        this.textContent.includes("Schedule")
      ) {
        showNotification("Welcome to BMW! Browse our exclusive collection.");
      }
    });
  });

const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(10, 14, 39, 0.98)";
    navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.15)";
  } else {
    navbar.style.background = "rgba(10, 14, 39, 0.97)";
    navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.1)";
  }
});

const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeIn 0.6s ease-out forwards";
      entry.target.style.opacity = "1";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document
  .querySelectorAll(
    ".vehicle-card, .highlight-card, .value-card, .dealership-card, .service-item"
  )
  .forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    showNotification("Thank you! Your message has been sent successfully.");
    contactForm.reset();
  });
}

const animStyles = document.createElement("style");
animStyles.textContent = `
    @keyframes slideInNotif { from { opacity: 0; transform: translateX(400px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes slideOutNotif { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(400px); } }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
`;
document.head.appendChild(animStyles);

document.querySelectorAll('a[href^="http"]').forEach((link) => {
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
});

console.log(
  "%c🏎️ BMW - The Ultimate Driving Machine",
  "font-size: 16px; font-weight: bold; color: #c49f2f;"
);
document.addEventListener("keydown", function (e) {
  if (e.key === "Tab") {
    document.body.classList.add("keyboard-nav");
  }
});

document.addEventListener("mousedown", function () {
  document.body.classList.remove("keyboard-nav");
});

console.log("✓ BMW Advertisement website loaded successfully!");
