const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const panels = Array.from(document.querySelectorAll("[data-relief-panel]"));
const dpi = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

let frameRequested = false;
let lastTime = 0;

function requestFrame() {
  if (!frameRequested) {
    frameRequested = true;
    requestAnimationFrame(drawFrame);
  }
}

function resizeCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width * dpi));
  const height = Math.max(1, Math.round(rect.height * dpi));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  return { width, height };
}

function setPanelPointer(panel, event) {
  const rect = panel.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  panel.dataset.hovering = "true";
  panel.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
  panel.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  panel.style.setProperty("--shine", "0.1");
  panel.__reliefPointer = { x, y, active: true };
  requestFrame();
}

function clearPanelPointer(panel) {
  panel.dataset.hovering = "false";
  panel.style.setProperty("--mx", "20%");
  panel.style.setProperty("--my", "35%");
  panel.style.setProperty("--shine", "0.02");
  panel.__reliefPointer = { x: 0.5, y: 0.35, active: false };
  requestFrame();
}

for (const panel of panels) {
  clearPanelPointer(panel);
  panel.addEventListener("pointermove", event => setPanelPointer(panel, event));
  panel.addEventListener("pointerenter", event => setPanelPointer(panel, event));
  panel.addEventListener("pointerleave", () => clearPanelPointer(panel));
}

for (const button of document.querySelectorAll(".faq-card button")) {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", expanded ? "false" : "true");
  });
}

function withSoftShadow(ctx, blur, x, y, color, draw) {
  ctx.save();
  ctx.shadowBlur = blur;
  ctx.shadowOffsetX = x;
  ctx.shadowOffsetY = y;
  ctx.shadowColor = color;
  draw();
  ctx.restore();
}

function drawHeadPath(ctx, x, y, s, facing = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * facing, s);
  ctx.beginPath();
  ctx.moveTo(-26, 38);
  ctx.bezierCurveTo(-22, -8, -8, -39, 22, -40);
  ctx.bezierCurveTo(45, -38, 57, -15, 44, 7);
  ctx.bezierCurveTo(58, 10, 57, 19, 41, 19);
  ctx.bezierCurveTo(31, 24, 29, 34, 35, 48);
  ctx.bezierCurveTo(12, 56, -10, 54, -26, 38);
  ctx.restore();
}

function drawBustPath(ctx, x, y, s, facing = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * facing, s);
  ctx.beginPath();
  ctx.moveTo(-30, 46);
  ctx.bezierCurveTo(-54, 96, -55, 172, -34, 262);
  ctx.lineTo(54, 262);
  ctx.bezierCurveTo(41, 168, 44, 94, 36, 46);
  ctx.bezierCurveTo(15, 58, -9, 58, -30, 46);
  ctx.restore();
}

function fillReliefShape(ctx, fill, stroke) {
  withSoftShadow(ctx, 14 * dpi, 8 * dpi, 8 * dpi, "rgba(70,70,66,.2)", () => {
    ctx.fillStyle = fill;
    ctx.fill();
  });
  withSoftShadow(ctx, 10 * dpi, -5 * dpi, -6 * dpi, "rgba(255,255,255,.92)", () => {
    ctx.strokeStyle = "rgba(255,255,255,.72)";
    ctx.lineWidth = Math.max(1, 2.2 * dpi);
    ctx.stroke();
  });
  ctx.strokeStyle = stroke;
  ctx.lineWidth = Math.max(0.8, 1.2 * dpi);
  ctx.stroke();
}

function drawHair(ctx, x, y, s, facing, variant) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * facing, s);
  ctx.strokeStyle = "rgba(126,126,119,.23)";
  ctx.lineWidth = 2 / Math.max(0.4, s);
  const locks = variant === "beads" ? 9 : 7;
  for (let i = 0; i < locks; i += 1) {
    const sx = -18 + i * 6;
    ctx.beginPath();
    ctx.moveTo(sx, -35 + Math.sin(i) * 3);
    ctx.bezierCurveTo(sx - 10, -10, sx + 8, 18, sx - 4, 48 + i * 3);
    ctx.stroke();
  }
  if (variant === "beads") {
    ctx.fillStyle = "rgba(232,232,226,.82)";
    for (let i = 0; i < 18; i += 1) {
      ctx.beginPath();
      ctx.arc(-22 + (i % 3) * 9, -26 + Math.floor(i / 3) * 10, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawReliefFigure(ctx, item, fill, stroke) {
  const { x, y, s, facing = 1, kind = "profile" } = item;
  drawBustPath(ctx, x, y, s, facing);
  fillReliefShape(ctx, fill, stroke);
  drawHeadPath(ctx, x, y, s, facing);
  fillReliefShape(ctx, fill, stroke);

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * facing, s);
  ctx.fillStyle = "rgba(118,118,112,.18)";
  ctx.beginPath();
  ctx.ellipse(30, -6, 3.8, 2.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(117,117,110,.18)";
  ctx.lineWidth = 1.4 / Math.max(0.4, s);
  ctx.beginPath();
  ctx.moveTo(31, 9);
  ctx.quadraticCurveTo(20, 16, 31, 21);
  ctx.stroke();

  ctx.strokeStyle = "rgba(118,118,112,.16)";
  ctx.lineWidth = 1.6 / Math.max(0.4, s);
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-15 + i * 14, 72);
    ctx.bezierCurveTo(-30 + i * 10, 116, -22 + i * 12, 176, -10 + i * 11, 246);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-26, 76);
  ctx.bezierCurveTo(-4, 92, 20, 94, 44, 80);
  ctx.stroke();
  ctx.restore();

  drawHair(ctx, x, y, s, facing, kind);
}

function drawMetallicReliefOverlay(ctx, item, alpha) {
  const { x, y, s, facing = 1, kind = "profile" } = item;
  const metal = ctx.createLinearGradient(x - 74 * s, y - 70 * s, x + 98 * s, y + 250 * s);
  metal.addColorStop(0, `rgba(249,249,245,${0.42 * alpha})`);
  metal.addColorStop(0.18, `rgba(177,177,170,${0.68 * alpha})`);
  metal.addColorStop(0.42, `rgba(92,92,86,${0.58 * alpha})`);
  metal.addColorStop(0.64, `rgba(232,232,226,${0.76 * alpha})`);
  metal.addColorStop(0.82, `rgba(118,118,112,${0.52 * alpha})`);
  metal.addColorStop(1, `rgba(245,245,240,${0.4 * alpha})`);

  ctx.save();
  ctx.fillStyle = metal;
  ctx.strokeStyle = `rgba(78,78,72,${0.32 * alpha})`;
  ctx.lineWidth = Math.max(1, 1.4 * dpi);
  drawBustPath(ctx, x, y, s, facing);
  ctx.fill();
  ctx.stroke();
  drawHeadPath(ctx, x, y, s, facing);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.55 * alpha;
  drawHair(ctx, x, y, s, facing, kind);
  ctx.restore();
}

function reliefItems(variant, width, height) {
  if (variant === 1) {
    return [
      { x: width * 0.28, y: height * 0.16, s: width / 980, kind: "helmet" },
      { x: width * 0.44, y: height * 0.16, s: width / 960, kind: "beads" },
      { x: width * 0.6, y: height * 0.16, s: width / 960 },
      { x: width * 0.24, y: height * 0.58, s: width / 980, kind: "helmet" },
      { x: width * 0.42, y: height * 0.58, s: width / 920, kind: "curl" },
      { x: width * 0.58, y: height * 0.58, s: width / 960, kind: "curl" }
    ];
  }
  if (variant === 2) {
    return [
      { x: width * 0.24, y: height * 0.16, s: width / 940, facing: -1, kind: "curl" },
      { x: width * 0.43, y: height * 0.16, s: width / 900, facing: -1, kind: "beads" },
      { x: width * 0.63, y: height * 0.16, s: width / 920, facing: -1 },
      { x: width * 0.28, y: height * 0.58, s: width / 980, facing: -1, kind: "beads" },
      { x: width * 0.48, y: height * 0.58, s: width / 920, facing: -1, kind: "curl" },
      { x: width * 0.67, y: height * 0.58, s: width / 960, facing: -1, kind: "beads" }
    ];
  }
  return [
    { x: width * 0.17, y: height * 0.27, s: width / 1260, kind: "beads" },
    { x: width * 0.34, y: height * 0.26, s: width / 1220, kind: "curl" },
    { x: width * 0.5, y: height * 0.27, s: width / 1260, kind: "veil" },
    { x: width * 0.68, y: height * 0.31, s: width / 1180, facing: -1, kind: "beads" },
    { x: width * 0.82, y: height * 0.25, s: width / 1240, facing: -1, kind: "helmet" }
  ];
}

function drawPegasusWing(ctx, width, height, fill, stroke) {
  ctx.save();
  ctx.translate(width * 0.66, height * 0.48);
  ctx.scale(width / 1100, height / 720);
  withSoftShadow(ctx, 15 * dpi, 7 * dpi, 7 * dpi, "rgba(66,66,62,.17)", () => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-20, 140);
    ctx.bezierCurveTo(18, 44, 86, -70, 158, -148);
    ctx.bezierCurveTo(120, -26, 128, 86, 84, 177);
    ctx.closePath();
    ctx.fill();
  });
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 8; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-12 + i * 10, 130 + i * 3);
    ctx.bezierCurveTo(26 + i * 8, 52, 62 + i * 10, -34, 140 - i * 3, -128 + i * 18);
    ctx.stroke();
  }
  ctx.restore();
}

function drawReliefCreature(ctx, width, height, fill, stroke) {
  ctx.save();
  ctx.translate(width * 0.28, height * 0.54);
  ctx.scale(width / 1180, height / 720);
  withSoftShadow(ctx, 13 * dpi, 7 * dpi, 8 * dpi, "rgba(66,66,62,.16)", () => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-92, 70);
    ctx.bezierCurveTo(-46, 14, 20, 18, 58, 58);
    ctx.bezierCurveTo(90, 92, 70, 132, 24, 138);
    ctx.bezierCurveTo(-26, 144, -84, 126, -104, 92);
    ctx.closePath();
    ctx.fill();
  });
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(54, 60);
  ctx.bezierCurveTo(90, 36, 120, 48, 130, 78);
  ctx.bezierCurveTo(107, 78, 93, 88, 76, 108);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-72, 118);
  ctx.lineTo(-92, 190);
  ctx.moveTo(-12, 132);
  ctx.lineTo(-18, 204);
  ctx.moveTo(38, 124);
  ctx.lineTo(56, 194);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(86, 42);
  ctx.quadraticCurveTo(116, 4, 148, 18);
  ctx.moveTo(98, 48);
  ctx.quadraticCurveTo(130, 20, 158, 44);
  ctx.stroke();
  ctx.restore();
}

function drawStars(ctx, width, height, time) {
  ctx.save();
  ctx.strokeStyle = "rgba(172,172,164,.35)";
  ctx.lineWidth = Math.max(1, width / 1200);
  const drift = reducedMotionQuery.matches ? 0 : Math.sin(time / 1400) * 2;
  for (let i = 0; i < 14; i += 1) {
    const x = (width * (0.08 + ((i * 29) % 83) / 100)) % width;
    const y = (height * (0.08 + ((i * 47) % 85) / 100)) % height;
    const r = 4 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x - r, y + drift);
    ctx.lineTo(x + r, y - drift);
    ctx.moveTo(x, y - r);
    ctx.lineTo(x, y + r);
    ctx.stroke();
  }
  ctx.restore();
}

function drawRelief(canvas, time, variant) {
  const ctx = canvas.getContext("2d");
  const { width, height } = resizeCanvas(canvas);
  const panel = canvas.closest("[data-relief-panel]");
  const pointer = panel?.__reliefPointer || { x: 0.5, y: 0.35, active: false };
  const shimmer = reducedMotionQuery.matches ? 0 : Math.sin(time / 2300 + variant) * 0.03;

  ctx.clearRect(0, 0, width, height);
  const base = ctx.createLinearGradient(0, 0, width, height);
  base.addColorStop(0, "#eeeeea");
  base.addColorStop(0.42, "#deddd8");
  base.addColorStop(0.72, "#f7f7f3");
  base.addColorStop(1, "#d1d1cc");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255,255,255,.25)";
  ctx.fillRect(0, 0, width, height);

  const paleFill = ctx.createLinearGradient(0, 0, width, height);
  paleFill.addColorStop(0, "#fbfbf7");
  paleFill.addColorStop(0.5 + shimmer, "#deded8");
  paleFill.addColorStop(1, "#ffffff");
  const paleStroke = "rgba(118,118,111,.18)";

  const items = reliefItems(variant, width, height);
  for (const item of items) {
    drawReliefFigure(ctx, item, paleFill, paleStroke);
  }
  if (variant === 0) {
    if (width > 900 * dpi) drawReliefCreature(ctx, width, height, paleFill, paleStroke);
    drawPegasusWing(ctx, width, height, paleFill, paleStroke);
  }

  if (pointer.active) {
    const mx = width * pointer.x;
    const my = height * pointer.y;
    for (const item of items) {
      const dx = mx - item.x;
      const dy = my - (item.y + 100 * item.s);
      const radius = Math.max(width, height) * (variant === 0 ? 0.24 : 0.18);
      const alpha = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
      if (alpha > 0.05) drawMetallicReliefOverlay(ctx, item, Math.min(1, alpha + 0.25));
    }
  }

  drawStars(ctx, width, height, time);
}

function drawArtifact(canvas, time) {
  const ctx = canvas.getContext("2d");
  const { width, height } = resizeCanvas(canvas);
  const motion = reducedMotionQuery.matches ? 0 : Math.sin(time / 1300);
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2, height / 2 + motion * height * 0.015);
  ctx.rotate(motion * 0.055);

  const vessel = ctx.createLinearGradient(-width * 0.28, 0, width * 0.28, 0);
  vessel.addColorStop(0, "#f1f1ed");
  vessel.addColorStop(0.36, "#ffffff");
  vessel.addColorStop(0.7, "#deded8");
  vessel.addColorStop(1, "#f7f7f2");

  withSoftShadow(ctx, 18 * dpi, 6 * dpi, 12 * dpi, "rgba(82,82,76,.18)", () => {
    ctx.fillStyle = vessel;
    ctx.beginPath();
    ctx.moveTo(-width * 0.18, -height * 0.34);
    ctx.bezierCurveTo(-width * 0.31, -height * 0.18, -width * 0.29, height * 0.11, -width * 0.11, height * 0.28);
    ctx.bezierCurveTo(-width * 0.04, height * 0.35, width * 0.11, height * 0.33, width * 0.19, height * 0.11);
    ctx.bezierCurveTo(width * 0.27, -height * 0.08, width * 0.21, -height * 0.27, width * 0.15, -height * 0.34);
    ctx.closePath();
    ctx.fill();
  });
  ctx.strokeStyle = "rgba(188,188,181,.55)";
  ctx.lineWidth = Math.max(1, 2 * dpi);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, -height * 0.37, width * 0.2, height * 0.058, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#fbfbf7";
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, height * 0.3, width * 0.19, height * 0.055, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "rgba(7,85,187,.18)";
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-width * 0.16 + i * width * 0.08, height * 0.12);
    ctx.lineTo(-width * 0.12 + i * width * 0.06, height * 0.18);
    ctx.lineTo(-width * 0.08 + i * width * 0.08, height * 0.12);
    ctx.stroke();
  }

  ctx.fillStyle = "#0755bb";
  ctx.font = `${Math.max(13, width * 0.11)}px Georgia`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("ATH", 0, -height * 0.035);
  ctx.fillText("FIELD", 0, height * 0.05);
  ctx.restore();
}

const reliefCanvases = [
  ["heroReliefCanvas", 0],
  ["leftReliefCanvas", 1],
  ["rightReliefCanvas", 2]
]
  .map(([id, variant]) => [document.getElementById(id), variant])
  .filter(([canvas]) => canvas);
const artifactCanvas = document.getElementById("artifactCanvas");

function drawFrame(time) {
  frameRequested = false;
  lastTime = reducedMotionQuery.matches ? 0 : time;
  if (artifactCanvas) drawArtifact(artifactCanvas, lastTime);
  for (const [canvas, variant] of reliefCanvases) {
    drawRelief(canvas, lastTime, variant);
  }
  if (!reducedMotionQuery.matches) requestFrame();
}

requestFrame();

window.addEventListener("resize", requestFrame);
reducedMotionQuery.addEventListener("change", requestFrame);

window.__frontAthensMotionProbe = {
  panels: panels.length,
  canvases: reliefCanvases.length + (artifactCanvas ? 1 : 0),
  hasCustomCursorFollower: false,
  hasPointerReliefPanels: panels.every(panel => panel.matches("[data-relief-panel]")),
  redrawNow() {
    drawFrame(lastTime);
  }
};
