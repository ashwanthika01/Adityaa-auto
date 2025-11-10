// Menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});

// Enquiry modal
const modal = document.getElementById("contact-modal");
document.getElementById("enquire-btn").onclick = () => modal.classList.add("show");
document.getElementById("enquire-btn-2").onclick = () => modal.classList.add("show");
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

// Scroll reveal
ScrollReveal().reveal(
  ".stat-item, .about-section, .mission-section, .why-choose, .services-section, .proprietor-section, .address-section",
  { duration: 1000, distance: "50px", easing: "ease-in-out", origin: "bottom", reset: true, interval: 100 }
);

// Particle background
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;
let particles = Array.from({ length: 70 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 2 + 1,
  dx: (Math.random() - 0.5),
  dy: (Math.random() - 0.5)
}));
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.fill();
    p.x += p.dx; p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  requestAnimationFrame(animate);
}
animate();
