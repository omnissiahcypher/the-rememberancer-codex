import { useRef, useEffect, useState, useCallback } from "react";
import {
  planets,
  eras,
  segmentumBoundaries,
  getActivePresences,
  getFactionById,
  getPlanetById,
  type Planet,
  type FactionPresence,
} from "../data/galaxyData";
import { drawFactionEmblem } from "./FactionEmblems";
import { renderProceduralGalaxy, renderGreatRift } from "./ProceduralGalaxy";

interface GalaxyMapProps {
  currentEra: number;
  onPlanetSelect: (planet: Planet | null) => void;
  selectedPlanet: Planet | null;
  onOpenSubFactions: () => void;
}

interface Camera {
  x: number;
  y: number;
  zoom: number;
}

function drawPlanet3D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  baseColor: string,
  isSelected: boolean,
  isHovered: boolean,
  time: number,
  planetId: string
) {
  ctx.save();

  // Glow
  const glowR = radius * (isSelected ? 3.5 : isHovered ? 2.8 : 2.0);
  const glowGrad = ctx.createRadialGradient(x, y, radius * 0.3, x, y, glowR);
  glowGrad.addColorStop(0, baseColor + "50");
  glowGrad.addColorStop(0.4, baseColor + "18");
  glowGrad.addColorStop(1, baseColor + "00");
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(x, y, glowR, 0, Math.PI * 2);
  ctx.fill();

  // 3D sphere gradient
  const lx = x - radius * 0.3;
  const ly = y - radius * 0.3;
  const sphGrad = ctx.createRadialGradient(lx, ly, radius * 0.05, x, y, radius);

  const r = parseInt(baseColor.slice(1, 3), 16);
  const g = parseInt(baseColor.slice(3, 5), 16);
  const b = parseInt(baseColor.slice(5, 7), 16);
  const lr = Math.min(255, r + 90);
  const lg = Math.min(255, g + 90);
  const lb = Math.min(255, b + 90);
  const dr = Math.max(0, r - 70);
  const dg = Math.max(0, g - 70);
  const db = Math.max(0, b - 70);

  sphGrad.addColorStop(0, `rgb(${lr},${lg},${lb})`);
  sphGrad.addColorStop(0.45, baseColor);
  sphGrad.addColorStop(1, `rgb(${dr},${dg},${db})`);

  ctx.fillStyle = sphGrad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Surface texture
  ctx.globalAlpha = 0.12;
  const seed = planetId.charCodeAt(0) * 137 + planetId.charCodeAt(1) * 37;
  for (let i = 0; i < 5; i++) {
    const ang = (seed + i * 72 + time * 0.3) * (Math.PI / 180);
    const d = radius * 0.35 * ((i % 3 + 1) / 3);
    ctx.fillStyle = i % 2 === 0 ? `rgba(${lr},${lg},${lb},0.25)` : `rgba(${dr},${dg},${db},0.35)`;
    ctx.beginPath();
    ctx.arc(x + Math.cos(ang) * d, y + Math.sin(ang) * d, radius * (0.12 + (i % 3) * 0.08), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Specular
  const specGrad = ctx.createRadialGradient(lx, ly, 0, lx, ly, radius * 0.55);
  specGrad.addColorStop(0, "rgba(255,255,255,0.4)");
  specGrad.addColorStop(0.5, "rgba(255,255,255,0.06)");
  specGrad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = specGrad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Atmosphere rim
  ctx.strokeStyle = baseColor + "50";
  ctx.lineWidth = Math.max(1, radius * 0.08);
  ctx.beginPath();
  ctx.arc(x, y, radius * 1.05, 0, Math.PI * 2);
  ctx.stroke();

  // Selection ring
  if (isSelected) {
    ctx.strokeStyle = "#d4a843";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(x, y, radius + 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.restore();
}

export default function GalaxyMap({ currentEra, onPlanetSelect, selectedPlanet, onOpenSubFactions }: GalaxyMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 0, zoom: 1 });
  const [hoveredPlanet, setHoveredPlanet] = useState<Planet | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [cameraStart, setCameraStart] = useState({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef(0);
  const touchRef = useRef<{ x: number; y: number; dist?: number; cX?: number; cY?: number } | null>(null);

  // World-to-screen transform
  const w2s = useCallback((wx: number, wy: number, cam: Camera, W: number, H: number) => {
    const sx = (wx * W - cam.x - W / 2) * cam.zoom + W / 2;
    const sy = (wy * H - cam.y - H / 2) * cam.zoom + H / 2;
    return { x: sx, y: sy };
  }, []);

  // Render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      timeRef.current += 1;
      const rect = canvas.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      const cam = camera;

      // Clear
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = "#06070c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      // Procedural galaxy background
      renderProceduralGalaxy(ctx, W, H, cam.x, cam.y, cam.zoom, timeRef.current);

      // Segmentum boundaries
      ctx.save();
      ctx.globalAlpha = 0.18;
      ctx.setLineDash([6, 5]);
      segmentumBoundaries.forEach(seg => {
        const c = w2s(seg.centerX, seg.centerY, cam, W, H);
        const rx = seg.radiusX * W * cam.zoom;
        const ry = seg.radiusY * H * cam.zoom;
        ctx.strokeStyle = "#3a6a3a";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#3a6a3a";
        ctx.font = `${Math.max(8, 10 * cam.zoom)}px 'Cinzel', serif`;
        ctx.textAlign = "center";
        ctx.globalAlpha = 0.3;
        ctx.fillText(seg.name, c.x, c.y - ry - 6);
        ctx.globalAlpha = 0.18;
      });
      ctx.setLineDash([]);
      ctx.restore();

      // Great Rift (era 12+)
      if (currentEra >= 12) {
        renderGreatRift(ctx, W, H, cam.x, cam.y, cam.zoom, timeRef.current);
      }

      // Active presences
      const activePresences = getActivePresences(currentEra);

      // Draw planets
      planets.forEach(planet => {
        const pos = w2s(planet.x, planet.y, cam, W, H);
        const baseR = (4 + planet.size * 4) * Math.max(0.6, cam.zoom * 0.8);
        const isSel = selectedPlanet?.id === planet.id;
        const isHov = hoveredPlanet?.id === planet.id;

        if (pos.x < -80 || pos.x > W + 80 || pos.y < -80 || pos.y > H + 80) return;

        drawPlanet3D(ctx, pos.x, pos.y, baseR, planet.color, isSel, isHov, timeRef.current, planet.id);

        // Label
        if (cam.zoom > 0.6 || isSel || isHov || planet.size >= 1.5) {
          ctx.save();
          ctx.fillStyle = isSel ? "#d4a843" : isHov ? "#c8c8c8" : "#777";
          ctx.font = `${isSel || isHov ? 'bold ' : ''}${Math.max(7, 9 * cam.zoom)}px 'Cinzel', serif`;
          ctx.textAlign = "center";
          ctx.globalAlpha = isSel || isHov ? 1 : Math.min(0.75, cam.zoom * 0.5);
          ctx.fillText(planet.name, pos.x, pos.y + baseR + 11);
          ctx.restore();
        }
      });

      // Faction emblems
      activePresences.forEach((pr: FactionPresence) => {
        const fac = getFactionById(pr.factionId);
        const pla = getPlanetById(pr.planetId);
        if (!fac || !pla) return;
        const pos = w2s(pla.x, pla.y, cam, W, H);
        if (pos.x < -80 || pos.x > W + 80 || pos.y < -80 || pos.y > H + 80) return;
        const baseR = (4 + pla.size * 4) * Math.max(0.6, cam.zoom * 0.8);
        const pps = activePresences.filter(p => p.planetId === pla.id);
        const idx = pps.indexOf(pr);
        const ang = (idx / pps.length) * Math.PI * 2 - Math.PI / 2;
        const d = baseR + 9 * Math.max(0.6, cam.zoom * 0.8);
        const ex = pos.x + Math.cos(ang) * d;
        const ey = pos.y + Math.sin(ang) * d;
        const es = Math.max(5, 8 * cam.zoom);
        const alpha = pr.strength === "major" ? 0.9 : pr.strength === "contested" ? 0.5 + Math.sin(timeRef.current * 0.05) * 0.3 : 0.45;
        drawFactionEmblem(ctx, fac.id, ex, ey, es, fac.color, alpha);
      });

      // Tooltip
      if (hoveredPlanet && !isDragging) {
        const pos = w2s(hoveredPlanet.x, hoveredPlanet.y, cam, W, H);
        const pFacs = activePresences.filter(p => p.planetId === hoveredPlanet.id).map(p => {
          const f = getFactionById(p.factionId);
          return f ? `${f.name} (${p.strength})` : "";
        }).filter(Boolean);
        const lines = [hoveredPlanet.name, hoveredPlanet.description, `Segmentum ${hoveredPlanet.segmentum}`, ...(pFacs.length ? ["", "Factions:"] : []), ...pFacs];
        ctx.save();
        ctx.font = "10px 'Cinzel', serif";
        const mw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 24;
        const th = lines.length * 16 + 16;
        let tx = Math.min(pos.x + 18, W - mw - 8);
        let ty = Math.max(pos.y - th - 5, 8);
        ctx.fillStyle = "rgba(8,10,16,0.94)";
        ctx.strokeStyle = "#d4a84330";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(tx, ty, mw, th, 4);
        ctx.fill();
        ctx.stroke();
        lines.forEach((l, i) => {
          ctx.fillStyle = i === 0 ? "#d4a843" : i < 3 ? "#999" : "#777";
          ctx.font = i === 0 ? "bold 10px 'Cinzel', serif" : "9px 'Cinzel', serif";
          ctx.textAlign = "left";
          ctx.fillText(l, tx + 12, ty + 14 + i * 16);
        });
        ctx.restore();
      }

      // Era label
      const era = eras[currentEra];
      if (era) {
        ctx.save();
        ctx.fillStyle = era.color;
        ctx.font = "bold 12px 'Cinzel', serif";
        ctx.globalAlpha = 0.45;
        ctx.fillText(`${era.name}  ·  ${era.year}`, 12, 22);
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [camera, currentEra, selectedPlanet, hoveredPlanet, isDragging, w2s]);

  // Resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      const c = canvas.getContext("2d");
      if (c) c.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setCameraStart({ x: camera.x, y: camera.y });
  }, [camera]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    if (isDragging) {
      setCamera(prev => ({
        ...prev,
        x: cameraStart.x - (e.clientX - dragStart.x) / prev.zoom,
        y: cameraStart.y - (e.clientY - dragStart.y) / prev.zoom,
      }));
      return;
    }

    const W = rect.width;
    const H = rect.height;
    let found: Planet | null = null;
    for (const p of planets) {
      const pos = w2s(p.x, p.y, camera, W, H);
      const r = (4 + p.size * 4) * Math.max(0.6, camera.zoom * 0.8);
      if (Math.hypot(mx - pos.x, my - pos.y) < r + 10) { found = p; break; }
    }
    setHoveredPlanet(found);
    canvas.style.cursor = found ? "pointer" : "grab";
  }, [isDragging, dragStart, cameraStart, camera, w2s]);

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    const wasDrag = isDragging && (Math.abs(e.clientX - dragStart.x) > 5 || Math.abs(e.clientY - dragStart.y) > 5);
    setIsDragging(false);
    if (!wasDrag && hoveredPlanet) onPlanetSelect(hoveredPlanet);
  }, [isDragging, dragStart, hoveredPlanet, onPlanetSelect]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setCamera(prev => ({ ...prev, zoom: Math.max(0.3, Math.min(8, prev.zoom * (e.deltaY > 0 ? 0.92 : 1.08))) }));
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, cX: camera.x, cY: camera.y };
      setIsDragging(true);
    } else if (e.touches.length === 2) {
      const d = Math.hypot(e.touches[1].clientX - e.touches[0].clientX, e.touches[1].clientY - e.touches[0].clientY);
      touchRef.current = { x: (e.touches[0].clientX + e.touches[1].clientX) / 2, y: (e.touches[0].clientY + e.touches[1].clientY) / 2, dist: d, cX: camera.x, cY: camera.y };
    }
  }, [camera]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    if (e.touches.length === 1 && touchRef.current && !touchRef.current.dist) {
      const dx = e.touches[0].clientX - touchRef.current.x;
      const dy = e.touches[0].clientY - touchRef.current.y;
      setCamera(prev => ({ ...prev, x: (touchRef.current?.cX ?? 0) - dx / prev.zoom, y: (touchRef.current?.cY ?? 0) - dy / prev.zoom }));
    } else if (e.touches.length === 2 && touchRef.current?.dist) {
      const d = Math.hypot(e.touches[1].clientX - e.touches[0].clientX, e.touches[1].clientY - e.touches[0].clientY);
      setCamera(prev => ({ ...prev, zoom: Math.max(0.3, Math.min(8, prev.zoom * (d / (touchRef.current?.dist ?? d)))) }));
      touchRef.current.dist = d;
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full touch-none"
      style={{ display: "block", cursor: "grab" }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => { setIsDragging(false); setHoveredPlanet(null); }}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={() => { setIsDragging(false); touchRef.current = null; }}
    />
  );
}
