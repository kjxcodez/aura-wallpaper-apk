const { createCanvas } = require("canvas");
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "assets", "images");

// Aura theme colors
const BG = "#080810";
const PURPLE = "#7B5EA7";
const VIOLET = "#9D6FE8";
const PINK = "#E879A0";

function drawAuraIcon(size, { background = true, monochrome = false } = {}) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");
  const cx = size / 2;
  const cy = size / 2;

  // Background
  if (background) {
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, size, size);

    // Radial glow
    const glow = ctx.createRadialGradient(
      cx,
      cy * 0.85,
      0,
      cx,
      cy * 0.85,
      size * 0.55,
    );
    glow.addColorStop(0, "rgba(157,111,232,0.35)");
    glow.addColorStop(0.4, "rgba(123,94,167,0.15)");
    glow.addColorStop(1, "rgba(8,8,16,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);
  } else {
    ctx.clearRect(0, 0, size, size);
  }

  // Draw stylized "A"
  const letterScale = background ? 0.45 : 0.3; // smaller for adaptive foreground (safe zone)
  const h = size * letterScale;
  const w = h * 0.82;
  const offsetY = background ? -size * 0.02 : 0;
  const topX = cx;
  const topY = cy - h / 2 + offsetY;
  const bottomLeftX = cx - w / 2;
  const bottomLeftY = cy + h / 2 + offsetY;
  const bottomRightX = cx + w / 2;
  const bottomRightY = cy + h / 2 + offsetY;
  const strokeW = size * 0.06;

  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = strokeW;

  if (monochrome) {
    ctx.strokeStyle = "#FFFFFF";
  } else {
    const grad = ctx.createLinearGradient(topX, topY, cx, bottomLeftY);
    grad.addColorStop(0, VIOLET);
    grad.addColorStop(0.6, PURPLE);
    grad.addColorStop(1, PINK);
    ctx.strokeStyle = grad;
  }

  // Left leg
  ctx.beginPath();
  ctx.moveTo(bottomLeftX, bottomLeftY);
  ctx.lineTo(topX, topY);
  ctx.stroke();

  // Right leg
  ctx.beginPath();
  ctx.moveTo(topX, topY);
  ctx.lineTo(bottomRightX, bottomRightY);
  ctx.stroke();

  // Crossbar
  const barY = cy + h * 0.12 + offsetY;
  const barInset = w * 0.18;
  ctx.lineWidth = strokeW * 0.7;
  ctx.beginPath();
  ctx.moveTo(bottomLeftX + barInset, barY);
  ctx.lineTo(bottomRightX - barInset, barY);
  ctx.stroke();

  // Glow dot at apex (non-monochrome only)
  if (!monochrome && background) {
    const dotGlow = ctx.createRadialGradient(
      topX,
      topY,
      0,
      topX,
      topY,
      size * 0.06,
    );
    dotGlow.addColorStop(0, "rgba(157,111,232,0.8)");
    dotGlow.addColorStop(1, "rgba(157,111,232,0)");
    ctx.fillStyle = dotGlow;
    ctx.beginPath();
    ctx.arc(topX, topY, size * 0.06, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas;
}

// 1. icon.png (iOS) — 1024x1024, full icon with bg
const icon = drawAuraIcon(1024);
fs.writeFileSync(path.join(OUT, "icon.png"), icon.toBuffer("image/png"));
console.log("✓ icon.png");

// 2. android-icon-foreground.png — transparent bg, content in safe zone
const fgCanvas = drawAuraIcon(1024, { background: false });
fs.writeFileSync(
  path.join(OUT, "android-icon-foreground.png"),
  fgCanvas.toBuffer("image/png"),
);
console.log("✓ android-icon-foreground.png");

// 3. android-icon-background.png — solid/gradient bg
const bgCanvas = createCanvas(1024, 1024);
const bgCtx = bgCanvas.getContext("2d");
bgCtx.fillStyle = BG;
bgCtx.fillRect(0, 0, 1024, 1024);
const bgGlow = bgCtx.createRadialGradient(512, 450, 0, 512, 450, 580);
bgGlow.addColorStop(0, "rgba(123,94,167,0.25)");
bgGlow.addColorStop(1, "rgba(8,8,16,0)");
bgCtx.fillStyle = bgGlow;
bgCtx.fillRect(0, 0, 1024, 1024);
fs.writeFileSync(
  path.join(OUT, "android-icon-background.png"),
  bgCanvas.toBuffer("image/png"),
);
console.log("✓ android-icon-background.png");

// 4. android-icon-monochrome.png — white on transparent
const mono = drawAuraIcon(1024, { background: false, monochrome: true });
fs.writeFileSync(
  path.join(OUT, "android-icon-monochrome.png"),
  mono.toBuffer("image/png"),
);
console.log("✓ android-icon-monochrome.png");

// 5. splash-icon.png — same as main icon
const splash = drawAuraIcon(1024);
fs.writeFileSync(
  path.join(OUT, "splash-icon.png"),
  splash.toBuffer("image/png"),
);
console.log("✓ splash-icon.png");

// 6. favicon.png — 48x48
const fav = drawAuraIcon(48);
fs.writeFileSync(path.join(OUT, "favicon.png"), fav.toBuffer("image/png"));
console.log("✓ favicon.png");

console.log("\nAll icons generated in assets/images/");
