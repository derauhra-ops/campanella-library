// ふわりと漂う魔法の火花
const canvas = document.getElementById("embers");
const ctx = canvas.getContext("2d");
let particles = [];
let width = 0, height = 0;
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  canvas.style.width = width + "px"; canvas.style.height = height + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({length: Math.min(65, Math.floor(width / 18))}, () => ({
    x: Math.random() * width, y: Math.random() * height,
    r: Math.random() * 1.5 + .35, speed: Math.random() * .32 + .08,
    drift: (Math.random() - .5) * .25, alpha: Math.random() * .55 + .15,
    phase: Math.random() * Math.PI * 2
  }));
}
function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  particles.forEach(p => {
    p.y -= p.speed; p.x += p.drift + Math.sin(p.phase += .012) * .12;
    if (p.y < -5) { p.y = height + 5; p.x = Math.random() * width; }
    if (p.x < -5) p.x = width + 5;
    if (p.x > width + 5) p.x = -5;
    const glow = p.alpha * (.65 + Math.sin(p.phase) * .35);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(218, 184, 119, ${glow})`; ctx.shadowBlur = 9;
    ctx.shadowColor = "rgba(218,184,119,.55)"; ctx.fill();
  });
  ctx.shadowBlur = 0;
  requestAnimationFrame(drawParticles);
}
resizeCanvas(); window.addEventListener("resize", resizeCanvas);
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) drawParticles();

// モバイルメニュー
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// 作品カードをクリックすると書物の断片が開く
const dialog = document.getElementById("bookDialog");
const title = document.getElementById("dialogTitle");
const description = document.getElementById("dialogDescription");
document.querySelectorAll(".book-card").forEach(card => {
  const open = () => {
    title.textContent = card.dataset.title;
    description.textContent = card.dataset.description;
    dialog.showModal();
  };
  card.querySelector(".open-book").addEventListener("click", open);
  card.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && event.target === card) {
      event.preventDefault(); open();
    }
  });
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

// スクロールに合わせて各セクションを静かに表示
const revealTargets = document.querySelectorAll(".section-kicker, .intro-grid, .center-heading, .book-card, .world-panel, .news-layout, .contact-inner");
revealTargets.forEach(el => el.classList.add("reveal-on-scroll"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("visible"));
}
document.getElementById("year").textContent = new Date().getFullYear();
