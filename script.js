const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");
const yearEl = document.getElementById("year");

yearEl.textContent = new Date().getFullYear();

menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("open");
});

mobileMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    mobileMenu.classList.remove("open");
  });
});

const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const item = btn.parentElement;
    const icon = btn.querySelector(".faq-icon");
    const isOpen = item.classList.toggle("open");
    icon.textContent = isOpen ? "-" : "+";
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    statusText.style.color = "#dc2626";
    statusText.textContent = "Please fill in all fields.";
    return;
  }

  if (!email.includes("@")) {
    statusText.style.color = "#dc2626";
    statusText.textContent = "Please enter a valid email address.";
    return;
  }

  statusText.style.color = "#059669";
  statusText.textContent = "Thank you, " + name + "! We received your message and will reply soon.";
  form.reset();
});
