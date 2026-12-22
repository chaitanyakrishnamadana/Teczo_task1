const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("show");
});

const navLinks = nav.querySelectorAll("a");
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("show");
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
  statusText.textContent = "Thank you, " + name + "! Your message has been sent.";
  form.reset();
});
