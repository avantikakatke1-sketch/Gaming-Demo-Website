const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const tournamentDate = new Date("2026-08-15T18:00:00+05:30").getTime();
const daysBox = document.getElementById("days");
const hoursBox = document.getElementById("hours");
const minutesBox = document.getElementById("minutes");
const secondsBox = document.getElementById("seconds");

function updateCountdown() {
  const now = Date.now();
  const distance = Math.max(tournamentDate - now, 0);

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysBox.textContent = String(days).padStart(2, "0");
  hoursBox.textContent = String(hours).padStart(2, "0");
  minutesBox.textContent = String(minutes).padStart(2, "0");
  secondsBox.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryImages = document.querySelectorAll(".gallery-grid img");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    galleryImages.forEach((image) => {
      const shouldShow = filter === "all" || image.dataset.category === filter;
      image.classList.toggle("hidden", !shouldShow);
    });
  });
});

const signupForm = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(signupForm);
  const teamName = formData.get("team");
  const gameName = formData.get("game");

  formMessage.textContent = `${teamName} has been registered for ${gameName}. Check your email for match details.`;
  signupForm.reset();
});