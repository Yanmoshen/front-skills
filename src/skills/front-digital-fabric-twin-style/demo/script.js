const header = document.querySelector("[data-site-header]");
const megaMenu = document.querySelector("[data-mega-menu]");
const menuTrigger = document.querySelector("[data-menu-trigger]");
const rotator = document.querySelector("#hero-rotator");
const canvas = document.querySelector("#fiber-canvas");
const drapeCanvas = document.querySelector("#drape-canvas");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const taglines = [
  "The next generation fabrics",
  "Digital twins of real materials",
  "Close the imagination gap"
];
let taglineIndex = 0;

function setHeaderMode() {
  header.classList.toggle("is-paper", window.scrollY > window.innerHeight * 0.72);
}

function openMenu() {
  if (!megaMenu || !menuTrigger) return;
  megaMenu.classList.add("is-open");
  menuTrigger.classList.add("is-open");
}

function closeMenu() {
  if (!megaMenu || !menuTrigger) return;
  megaMenu.classList.remove("is-open");
  menuTrigger.classList.remove("is-open");
}

if (menuTrigger && megaMenu) {
  menuTrigger.addEventListener("mouseenter", openMenu);
  menuTrigger.addEventListener("focus", openMenu);
  megaMenu.addEventListener("mouseenter", openMenu);
  menuTrigger.addEventListener("mouseleave", () => setTimeout(() => {
    if (!megaMenu.matches(":hover")) closeMenu();
  }, 120));
  megaMenu.addEventListener("mouseleave", closeMenu);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}

function resizeCanvas(target) {
  const rect = target.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  target.width = Math.max(1, Math.floor(rect.width * dpr));
  target.height = Math.max(1, Math.floor(rect.height * dpr));
  const ctx = target.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width: rect.width, height: rect.height };
}

function drawWeaveSphere(ctx, x, y, r, base, phase) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  const shade = ctx.createRadialGradient(x - r * 0.45, y - r * 0.52, r * 0.05, x + r * 0.3, y + r * 0.35, r * 1.1);
  shade.addColorStop(0, "#f1dfd8");
  shade.addColorStop(0.35, base);
  shade.addColorStop(1, "#3d2b28");
  ctx.fillStyle = shade;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1;
  for (let i = -r; i < r; i += 5) {
    ctx.beginPath();
    ctx.moveTo(x - r, y + i + Math.sin((i + phase) * 0.04) * 5);
    ctx.lineTo(x + r, y + i + Math.sin((i + phase) * 0.04) * 5);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = "#111111";
  for (let i = -r; i < r; i += 6) {
    ctx.beginPath();
    ctx.moveTo(x + i + Math.cos((i + phase) * 0.05) * 4, y - r);
    ctx.lineTo(x + i + Math.cos((i + phase) * 0.05) * 4, y + r);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHero(time = 0) {
  if (!canvas) return;
  const { ctx, width, height } = resizeCanvas(canvas);
  const phase = time * 0.04;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#c29a94";
  ctx.fillRect(0, 0, width, height);
  drawWeaveSphere(ctx, width * 0.9, height * 0.2, 48, "#ccb8b3", phase);
  drawWeaveSphere(ctx, width * 0.78, height * 0.68, 72, "#b98d88", phase + 40);
  drawWeaveSphere(ctx, width * 0.28, height + 62, 136, "#d99a5e", phase + 80);
  if (width < 640) {
    drawWeaveSphere(ctx, width * 0.76, height * 0.21, 48, "#ccb8b3", phase);
    drawWeaveSphere(ctx, width + 24, height * 0.58, 72, "#b98d88", phase + 40);
    drawWeaveSphere(ctx, width * 0.08, height + 58, 88, "#d99a5e", phase + 80);
  }
}

function drawDrape(time = 0) {
  if (!drapeCanvas) return;
  const { ctx, width, height } = resizeCanvas(drapeCanvas);
  const phase = time * 0.002;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(0,0,0,0)";
  ctx.fillRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width * 0.5, height * 0.48);
  ctx.beginPath();
  ctx.moveTo(-132, -74);
  for (let i = -132; i <= 132; i += 12) {
    const y = -74 + Math.sin(i * 0.05 + phase) * 10;
    ctx.lineTo(i, y);
  }
  ctx.bezierCurveTo(126, 10, 114, 86, 70, 104);
  ctx.bezierCurveTo(22, 126, -5, 78, -44, 104);
  ctx.bezierCurveTo(-98, 74, -130, 38, -132, -74);
  ctx.closePath();
  const cloth = ctx.createLinearGradient(-140, -90, 130, 120);
  cloth.addColorStop(0, "#eeeeee");
  cloth.addColorStop(0.45, "#8f8f8f");
  cloth.addColorStop(1, "#3f3f3f");
  ctx.fillStyle = cloth;
  ctx.fill();
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = "#ffffff";
  for (let x = -120; x <= 120; x += 9) {
    ctx.beginPath();
    ctx.moveTo(x, -66 + Math.sin(x * 0.08 + phase) * 6);
    ctx.bezierCurveTo(x + 8, -10, x - 8, 52, x + Math.sin(x) * 4, 112);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = "#111111";
  for (let y = -52; y <= 86; y += 8) {
    ctx.beginPath();
    ctx.moveTo(-124, y + Math.sin(y * 0.09 + phase) * 5);
    ctx.lineTo(118, y + Math.cos(y * 0.08 + phase) * 4);
    ctx.stroke();
  }
  ctx.restore();
}

function animate(time) {
  drawHero(time);
  drawDrape(time);
  if (!prefersReducedMotion.matches) {
    window.requestAnimationFrame(animate);
  }
}

if (!prefersReducedMotion.matches) {
  window.requestAnimationFrame(animate);
  window.setInterval(() => {
    taglineIndex = (taglineIndex + 1) % taglines.length;
    rotator.textContent = taglines[taglineIndex];
  }, 1500);
} else {
  drawHero(0);
  drawDrape(0);
}

window.addEventListener("resize", () => {
  drawHero(0);
  drawDrape(0);
});
window.addEventListener("scroll", setHeaderMode, { passive: true });
setHeaderMode();
