// Procedural Milky Way galaxy renderer for WH40K
// Draws spiral arms, nebulae, dust lanes, star clusters
// Now with perspective tilt to match canonical WH40K galaxy map angle

// Simple seeded random for reproducible results
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

interface Star {
  x: number; // 0-1 normalized (flat galactic plane)
  y: number;
  brightness: number;
  size: number;
  hue: number;
  arm: number; // which spiral arm (-1 for background)
}

interface NebulaPatch {
  x: number;
  y: number;
  radiusX: number;
  radiusY: number;
  rotation: number;
  r: number;
  g: number;
  b: number;
  opacity: number;
}

let cachedStars: Star[] | null = null;
let cachedNebulae: NebulaPatch[] | null = null;

function generateStars(): Star[] {
  if (cachedStars) return cachedStars;
  
  const rng = seededRandom(40000);
  const stars: Star[] = [];
  
  const centerX = 0.50;
  const centerY = 0.50;
  const numArms = 4;
  const armSpread = 0.06;
  const armWindFactor = 2.8;
  
  // Background stars (scattered everywhere)
  for (let i = 0; i < 3000; i++) {
    stars.push({
      x: rng(),
      y: rng(),
      brightness: 0.1 + rng() * 0.4,
      size: 0.3 + rng() * 0.8,
      hue: rng() < 0.3 ? 200 + rng() * 60 : rng() < 0.6 ? 30 + rng() * 30 : 0,
      arm: -1,
    });
  }
  
  // Spiral arm stars
  for (let arm = 0; arm < numArms; arm++) {
    const armAngleOffset = (arm / numArms) * Math.PI * 2;
    const numStarsInArm = 2500;
    
    for (let i = 0; i < numStarsInArm; i++) {
      const t = rng();
      const dist = 0.03 + t * 0.42;
      const angle = armAngleOffset + t * armWindFactor * Math.PI;
      
      const spread = armSpread * (0.5 + t * 1.5);
      const perpOffset = (rng() - 0.5) * spread * 2;
      const alongOffset = (rng() - 0.5) * 0.02;
      
      const x = centerX + Math.cos(angle + alongOffset) * (dist + perpOffset);
      const y = centerY + Math.sin(angle + alongOffset) * (dist + perpOffset);
      
      if (x < -0.05 || x > 1.05 || y < -0.05 || y > 1.05) continue;
      
      const centralBrightness = Math.max(0, 1 - dist * 2);
      const brightness = 0.2 + rng() * 0.6 + centralBrightness * 0.3;
      
      stars.push({
        x,
        y,
        brightness: Math.min(1, brightness),
        size: 0.4 + rng() * 1.2 + (1 - t) * 0.8,
        hue: rng() < 0.2 ? 210 + rng() * 40 : rng() < 0.5 ? 30 + rng() * 30 : 50 + rng() * 10,
        arm,
      });
    }
  }
  
  // Dense core stars
  for (let i = 0; i < 4000; i++) {
    const angle = rng() * Math.PI * 2;
    const dist = rng() * rng() * 0.12;
    const x = centerX + Math.cos(angle) * dist;
    const y = centerY + Math.sin(angle) * dist;
    
    stars.push({
      x,
      y,
      brightness: 0.5 + rng() * 0.5,
      size: 0.3 + rng() * 0.6,
      hue: 40 + rng() * 20,
      arm: -1,
    });
  }
  
  cachedStars = stars;
  return stars;
}

function generateNebulae(): NebulaPatch[] {
  if (cachedNebulae) return cachedNebulae;
  
  const rng = seededRandom(41000);
  const nebulae: NebulaPatch[] = [];
  
  const centerX = 0.50;
  const centerY = 0.50;
  
  // Diffuse glow along spiral arms
  for (let arm = 0; arm < 4; arm++) {
    const armAngleOffset = (arm / 4) * Math.PI * 2;
    for (let i = 0; i < 12; i++) {
      const t = 0.1 + (i / 12) * 0.8;
      const dist = 0.05 + t * 0.35;
      const angle = armAngleOffset + t * 2.8 * Math.PI;
      
      const x = centerX + Math.cos(angle) * dist;
      const y = centerY + Math.sin(angle) * dist;
      
      const colorChoice = rng();
      let r: number, g: number, b: number;
      if (colorChoice < 0.5) {
        r = 180 + rng() * 60; g = 120 + rng() * 40; b = 40 + rng() * 30;
      } else if (colorChoice < 0.75) {
        r = 80 + rng() * 40; g = 60 + rng() * 40; b = 150 + rng() * 80;
      } else {
        r = 150 + rng() * 60; g = 50 + rng() * 30; b = 60 + rng() * 40;
      }
      
      nebulae.push({
        x, y,
        radiusX: 0.04 + rng() * 0.06,
        radiusY: 0.04 + rng() * 0.06, // now circular since perspective handles the squash
        rotation: rng() * Math.PI,
        r, g, b,
        opacity: 0.03 + rng() * 0.06,
      });
    }
  }
  
  // Central bright core nebula
  nebulae.push({
    x: centerX, y: centerY,
    radiusX: 0.10, radiusY: 0.10,
    rotation: 0.2,
    r: 255, g: 230, b: 180,
    opacity: 0.12,
  });
  nebulae.push({
    x: centerX, y: centerY,
    radiusX: 0.06, radiusY: 0.06,
    rotation: 0.2,
    r: 255, g: 245, b: 220,
    opacity: 0.15,
  });
  
  // Eye of Terror region (warp glow)
  nebulae.push({
    x: 0.38, y: 0.38,
    radiusX: 0.04, radiusY: 0.04,
    rotation: 0,
    r: 180, g: 40, b: 180,
    opacity: 0.08,
  });
  nebulae.push({
    x: 0.38, y: 0.38,
    radiusX: 0.025, radiusY: 0.025,
    rotation: 0,
    r: 220, g: 60, b: 220,
    opacity: 0.12,
  });
  
  // Maelstrom
  nebulae.push({
    x: 0.55, y: 0.50,
    radiusX: 0.02, radiusY: 0.02,
    rotation: 0,
    r: 120, g: 60, b: 180,
    opacity: 0.06,
  });
  
  cachedNebulae = nebulae;
  return nebulae;
}

// Apply perspective tilt: transforms flat galactic-plane coords into tilted screen coords
// This creates the ~25-30 degree viewing angle matching the canonical WH40K galaxy map
export function applyPerspective(
  flatX: number, // 0-1 flat galactic x
  flatY: number, // 0-1 flat galactic y
  width: number,
  height: number,
  camX: number,
  camY: number,
  zoom: number
): { x: number; y: number } {
  // Galaxy center in flat space
  const cx = 0.50;
  const cy = 0.50;
  
  // Offset from center
  const dx = flatX - cx;
  const dy = flatY - cy;
  
  // Tilt parameters matching the reference image angle
  const tiltAngle = 0.48; // ~27 degrees, matching the reference photo
  const cosT = Math.cos(tiltAngle);
  
  // Apply perspective: compress y-axis and shift based on position
  // This creates the tilted disc effect
  const perspX = cx + dx;
  const perspY = cy + dy * cosT; // Compress vertically
  
  // Convert to screen space with camera
  const px = perspX * width;
  const py = perspY * height;
  const sx = (px - camX - width / 2) * zoom + width / 2;
  const sy = (py - camY - height / 2) * zoom + height / 2;
  
  return { x: sx, y: sy };
}

export function renderProceduralGalaxy(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  camX: number,
  camY: number,
  zoom: number,
  time: number
) {
  const stars = generateStars();
  const nebulae = generateNebulae();
  
  // Transform with perspective
  const toScreen = (wx: number, wy: number) => {
    return applyPerspective(wx, wy, width, height, camX, camY, zoom);
  };
  
  // Draw nebulae (diffuse glow patches)
  nebulae.forEach(neb => {
    const pos = toScreen(neb.x, neb.y);
    const rx = neb.radiusX * width * zoom;
    const ry = neb.radiusY * height * zoom * Math.cos(0.48); // perspective squash
    
    if (pos.x + rx < -50 || pos.x - rx > width + 50 || pos.y + ry < -50 || pos.y - ry > height + 50) return;
    
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(neb.rotation);
    
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(rx, ry));
    grad.addColorStop(0, `rgba(${neb.r},${neb.g},${neb.b},${neb.opacity})`);
    grad.addColorStop(0.4, `rgba(${neb.r},${neb.g},${neb.b},${neb.opacity * 0.5})`);
    grad.addColorStop(1, `rgba(${neb.r},${neb.g},${neb.b},0)`);
    
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
  
  // Draw stars
  const minVisible = 0.3 / zoom;
  
  stars.forEach(star => {
    if (star.size < minVisible && star.arm === -1) return;
    
    const pos = toScreen(star.x, star.y);
    
    if (pos.x < -5 || pos.x > width + 5 || pos.y < -5 || pos.y > height + 5) return;
    
    const screenSize = Math.max(0.3, star.size * zoom * 0.7);
    
    let brightness = star.brightness;
    if (star.arm === -1) {
      brightness *= 0.7 + Math.sin(time * 0.015 + star.x * 100 + star.y * 73) * 0.3;
    }
    
    let r: number, g: number, b: number;
    if (star.hue < 60) {
      r = 255; g = 230 + star.hue * 0.4; b = 180 + star.hue;
    } else if (star.hue < 120) {
      r = 220; g = 230; b = 255;
    } else {
      r = 160 + (star.hue - 120) * 0.5; g = 180 + (star.hue - 120) * 0.3; b = 255;
    }
    
    if (screenSize > 1.2) {
      const glowGrad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, screenSize * 2.5);
      glowGrad.addColorStop(0, `rgba(${r},${g},${b},${brightness * 0.6})`);
      glowGrad.addColorStop(0.3, `rgba(${r},${g},${b},${brightness * 0.2})`);
      glowGrad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, screenSize * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    
    ctx.fillStyle = `rgba(${r},${g},${b},${brightness})`;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, screenSize * 0.5, 0, Math.PI * 2);
    ctx.fill();
  });
  
  // Dust lanes
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = 0.15;
  
  for (let lane = 0; lane < 4; lane++) {
    const laneAngle = (lane / 4) * Math.PI * 2 + Math.PI / 4;
    for (let t = 0.1; t < 0.8; t += 0.15) {
      const dist = 0.05 + t * 0.35;
      const angle = laneAngle + t * 2.8 * Math.PI;
      const fx = 0.50 + Math.cos(angle) * dist;
      const fy = 0.50 + Math.sin(angle) * dist;
      
      const pos = toScreen(fx, fy);
      const r = 0.025 * width * zoom;
      
      if (pos.x + r < 0 || pos.x - r > width || pos.y + r < 0 || pos.y - r > height) continue;
      
      const grad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, r);
      grad.addColorStop(0, 'rgba(5,5,10,0.3)');
      grad.addColorStop(1, 'rgba(5,5,10,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function renderGreatRift(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  camX: number,
  camY: number,
  zoom: number,
  time: number
) {
  ctx.save();
  const steps = 40;
  
  for (let pass = 0; pass < 4; pass++) {
    const lineWidth = (22 - pass * 5) * zoom;
    const alpha = 0.06 + pass * 0.06;
    ctx.lineWidth = lineWidth;
    ctx.globalAlpha = alpha;
    ctx.lineCap = "round";
    ctx.strokeStyle = pass === 3 ? "#ff3060" : pass === 2 ? "#d02050" : pass === 1 ? "#a01040" : "#600020";
    
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const wx = 0.05 + t * 0.90;
      const wy = 0.44 + Math.sin(t * Math.PI * 2.2 + time * 0.006 + pass * 0.2) * 0.035
                       + Math.sin(t * Math.PI * 5 + time * 0.003) * 0.01;
      const pt = applyPerspective(wx, wy, width, height, camX, camY, zoom);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
  }
  ctx.restore();
}
