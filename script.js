// // Smooth scrolling for nav links
// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//     anchor.addEventListener('click', function (e) {
//         e.preventDefault();
//         document.querySelector(this.getAttribute('href')).scrollIntoView({
//             behavior: 'smooth'
//         });
//     });
// });

// // Particles.js config for hero background
// particlesJS('particles-js', {
//     particles: {
//         number: { value: 80, density: { enable: true, value_area: 800 } },
//         color: { value: '#00d4ff' },
//         shape: { type: 'circle' },
//         opacity: { value: 0.5, random: true },
//         size: { value: 3, random: true },
//         line_linked: { enable: true, distance: 150, color: '#00d4ff', opacity: 0.4, width: 1 },
//         move: { enable: true, speed: 2, direction: 'none', random: true, straight: false, out_mode:










// THEME TOGGLE SCRIPT
const toggleBtn = document.getElementById("theme-toggle");
const icon = toggleBtn.querySelector("i");
const body = document.body;

// Check localStorage to keep theme on reload
if (localStorage.getItem("theme") === "light") {
  body.classList.add("light-theme");
  icon.classList.replace("fa-moon", "fa-sun");
}

// Toggle on click
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light-theme");

  // Switch icon and save theme preference
  if (body.classList.contains("light-theme")) {
    icon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "light");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "dark");
  }
});
