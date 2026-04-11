// SVG-based faction emblem renderers
// These draw simplified versions of each faction's iconic symbol

export function drawFactionEmblem(
  ctx: CanvasRenderingContext2D,
  factionId: string,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha: number = 1.0
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  
  const s = size;
  
  switch (factionId) {
    case "imperium":
      drawAquila(ctx, s, color);
      break;
    case "chaos":
      drawChaosStar(ctx, s, color);
      break;
    case "orks":
      drawOrkGlyph(ctx, s, color);
      break;
    case "eldar":
      drawEldarRune(ctx, s, color);
      break;
    case "tau":
      drawTauSymbol(ctx, s, color);
      break;
    case "necrons":
      drawNecronSymbol(ctx, s, color);
      break;
    case "tyranids":
      drawTyranidSymbol(ctx, s, color);
      break;
    case "dark_eldar":
      drawDrukhariSymbol(ctx, s, color);
      break;
    default:
      drawDefaultMarker(ctx, s, color);
  }
  
  ctx.restore();
}

function drawAquila(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = s * 0.08;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  
  // Simplified Imperial Aquila - double-headed eagle
  ctx.beginPath();
  // Left wing
  ctx.moveTo(0, -s * 0.1);
  ctx.lineTo(-s * 0.5, -s * 0.4);
  ctx.lineTo(-s * 0.35, -s * 0.15);
  ctx.lineTo(-s * 0.6, -s * 0.25);
  ctx.lineTo(-s * 0.3, 0);
  ctx.lineTo(-s * 0.5, s * 0.1);
  ctx.lineTo(-s * 0.15, s * 0.05);
  // Center
  ctx.lineTo(0, s * 0.3);
  // Right wing (mirror)
  ctx.lineTo(s * 0.15, s * 0.05);
  ctx.lineTo(s * 0.5, s * 0.1);
  ctx.lineTo(s * 0.3, 0);
  ctx.lineTo(s * 0.6, -s * 0.25);
  ctx.lineTo(s * 0.35, -s * 0.15);
  ctx.lineTo(s * 0.5, -s * 0.4);
  ctx.closePath();
  ctx.fill();
  
  // Skull in center
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  ctx.arc(0, -s * 0.05, s * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, -s * 0.05, s * 0.07, 0, Math.PI * 2);
  ctx.fill();
}

function drawChaosStar(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = s * 0.06;
  
  // Eight-pointed star of Chaos
  const points = 8;
  const outerR = s * 0.5;
  const innerR = s * 0.15;
  
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    if (i === 0) ctx.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
    else ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
  }
  ctx.closePath();
  ctx.fill();
  
  // Center circle
  ctx.fillStyle = "#1a0000";
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.1, 0, Math.PI * 2);
  ctx.fill();
}

function drawOrkGlyph(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.fillStyle = color;
  
  // Ork skull glyph - simplified
  // Head shape
  ctx.beginPath();
  ctx.ellipse(0, -s * 0.1, s * 0.3, s * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Jaw
  ctx.beginPath();
  ctx.moveTo(-s * 0.25, s * 0.1);
  ctx.lineTo(-s * 0.3, s * 0.4);
  ctx.lineTo(-s * 0.1, s * 0.3);
  ctx.lineTo(0, s * 0.45);
  ctx.lineTo(s * 0.1, s * 0.3);
  ctx.lineTo(s * 0.3, s * 0.4);
  ctx.lineTo(s * 0.25, s * 0.1);
  ctx.closePath();
  ctx.fill();
  
  // Eyes
  ctx.fillStyle = "#1a0a00";
  ctx.beginPath();
  ctx.arc(-s * 0.12, -s * 0.15, s * 0.08, 0, Math.PI * 2);
  ctx.arc(s * 0.12, -s * 0.15, s * 0.08, 0, Math.PI * 2);
  ctx.fill();
}

function drawEldarRune(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = s * 0.08;
  ctx.lineCap = "round";
  
  // Aeldari spirit stone / rune shape  
  // Outer teardrop
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.5);
  ctx.bezierCurveTo(-s * 0.35, -s * 0.2, -s * 0.35, s * 0.2, 0, s * 0.5);
  ctx.bezierCurveTo(s * 0.35, s * 0.2, s * 0.35, -s * 0.2, 0, -s * 0.5);
  ctx.stroke();
  
  // Inner diamond
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.25);
  ctx.lineTo(-s * 0.15, 0);
  ctx.lineTo(0, s * 0.25);
  ctx.lineTo(s * 0.15, 0);
  ctx.closePath();
  ctx.fill();
}

function drawTauSymbol(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = s * 0.1;
  ctx.lineCap = "round";
  
  // T'au Empire symbol - circular with inner mark
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.4, 0, Math.PI * 2);
  ctx.stroke();
  
  // Center vertical line
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.25);
  ctx.lineTo(0, s * 0.1);
  ctx.stroke();
  
  // Horizontal crossbar
  ctx.beginPath();
  ctx.moveTo(-s * 0.2, -s * 0.1);
  ctx.lineTo(s * 0.2, -s * 0.1);
  ctx.stroke();
  
  // Lower lines
  ctx.lineWidth = s * 0.07;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.1);
  ctx.lineTo(-s * 0.15, s * 0.3);
  ctx.moveTo(0, s * 0.1);
  ctx.lineTo(s * 0.15, s * 0.3);
  ctx.stroke();
}

function drawNecronSymbol(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = s * 0.08;
  ctx.lineCap = "round";
  
  // Necron ankh / dynasty symbol
  // Top circle
  ctx.beginPath();
  ctx.arc(0, -s * 0.2, s * 0.18, 0, Math.PI * 2);
  ctx.stroke();
  
  // Vertical bar
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.02);
  ctx.lineTo(0, s * 0.45);
  ctx.stroke();
  
  // Crossbar
  ctx.beginPath();
  ctx.moveTo(-s * 0.2, s * 0.15);
  ctx.lineTo(s * 0.2, s * 0.15);
  ctx.stroke();
  
  // Glowing dot center
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, -s * 0.2, s * 0.06, 0, Math.PI * 2);
  ctx.fill();
}

function drawTyranidSymbol(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = s * 0.06;
  
  // Tyranid bio-form - three talon shape
  // Center tendril
  ctx.beginPath();
  ctx.moveTo(0, s * 0.5);
  ctx.quadraticCurveTo(-s * 0.1, 0, 0, -s * 0.5);
  ctx.quadraticCurveTo(s * 0.1, 0, 0, s * 0.5);
  ctx.fill();
  
  // Left talon
  ctx.beginPath();
  ctx.moveTo(-s * 0.05, s * 0.2);
  ctx.quadraticCurveTo(-s * 0.3, -s * 0.1, -s * 0.4, -s * 0.4);
  ctx.quadraticCurveTo(-s * 0.2, -s * 0.05, -s * 0.05, s * 0.2);
  ctx.fill();
  
  // Right talon
  ctx.beginPath();
  ctx.moveTo(s * 0.05, s * 0.2);
  ctx.quadraticCurveTo(s * 0.3, -s * 0.1, s * 0.4, -s * 0.4);
  ctx.quadraticCurveTo(s * 0.2, -s * 0.05, s * 0.05, s * 0.2);
  ctx.fill();
}

function drawDrukhariSymbol(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = s * 0.07;
  ctx.lineCap = "round";
  
  // Drukhari barbed symbol
  // Central blade
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.5);
  ctx.lineTo(-s * 0.1, 0);
  ctx.lineTo(0, s * 0.5);
  ctx.lineTo(s * 0.1, 0);
  ctx.closePath();
  ctx.fill();
  
  // Left barbs
  ctx.beginPath();
  ctx.moveTo(-s * 0.1, -s * 0.15);
  ctx.lineTo(-s * 0.35, -s * 0.35);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-s * 0.1, s * 0.15);
  ctx.lineTo(-s * 0.35, s * 0.35);
  ctx.stroke();
  
  // Right barbs
  ctx.beginPath();
  ctx.moveTo(s * 0.1, -s * 0.15);
  ctx.lineTo(s * 0.35, -s * 0.35);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(s * 0.1, s * 0.15);
  ctx.lineTo(s * 0.35, s * 0.35);
  ctx.stroke();
}

function drawDefaultMarker(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.3, 0, Math.PI * 2);
  ctx.fill();
}
