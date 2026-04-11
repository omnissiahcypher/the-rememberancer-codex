import { useRef, useEffect, useState, useCallback } from "react";
import {
  planets,
  factions,
  eras,
  segmentumBoundaries,
  getActivePresences,
  getFactionById,
  getPlanetById,
  type Planet,
  type FactionPresence,
} from "../data/galaxyData";
import { drawFactionEmblem } from "./FactionEmblems";
import galaxyMapUrl from "@assets/galaxy-map.jpeg";

interface GalaxyMapProps {
  currentEra: number;
  onPlanetSelect: (planet: Planet | null) => void;
  selectedPlanet: Planet | null;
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

  // Glow effect
  const glowRadius = radius * (isSelected ? 3.0 : isHovered ? 2.5 : 1.8);
  const glowGrad = ctx.createRadialGradient(x, y, radius * 0.5, x, y, glowRadius);
  glowGrad.addColorStop(0, baseColor + "40");
  glowGrad.addColorStop(0.5, baseColor + "15");
  glowGrad.addColorStop(1, baseColor + "00");
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
  ctx.fill();

  // Planet base sphere with 3D gradient
  const lightX = x - radius * 0.3;
  const lightY = y - radius * 0.3;
  const sphereGrad = ctx.createRadialGradient(lightX, lightY, radius * 0.1, x, y, radius);

  const r = parseInt(baseColor.slice(1, 3), 16);
  const g = parseInt(baseColor.slice(3, 5), 16);
  const b = parseInt(baseColor.slice(5, 7), 16);

  const lightR = Math.min(255, r + 80);
  const lightG = Math.min(255, g + 80);
  const lightB = Math.min(255, b + 80);
  const darkR = Math.max(0, r - 60);
  const darkG = Math.max(0, g - 60);
  const darkB = Math.max(0, b - 60);

  sphereGrad.addColorStop(0, `rgb(${lightR},${lightG},${lightB})`);
  sphereGrad.addColorStop(0.5, baseColor);
  sphereGrad.addColorStop(1, `rgb(${darkR},${darkG},${darkB})`);

  ctx.fillStyle = sphereGrad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Surface detail
  ctx.globalAlpha = 0.15;
  const seed = planetId.charCodeAt(0) * 137;
  for (let i = 0; i < 6; i++) {
    const angle = (seed + i * 60 + time * 0.5) * (Math.PI / 180);
    const dist = radius * 0.4 * ((i % 3 + 1) / 3);
    const cx = x + Math.cos(angle) * dist;
    const cy = y + Math.sin(angle) * dist;
    const cr = radius * (0.15 + (i % 3) * 0.1);
    ctx.fillStyle = i % 2 === 0
      ? `rgba(${lightR},${lightG},${lightB},0.3)`
      : `rgba(${darkR},${darkG},${darkB},0.4)`;
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Specular highlight
  const specGrad = ctx.createRadialGradient(lightX, lightY, 0, lightX, lightY, radius * 0.6);
  specGrad.addColorStop(0, "rgba(255,255,255,0.35)");
  specGrad.addColorStop(0.5, "rgba(255,255,255,0.08)");
  specGrad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = specGrad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Atmosphere rim
  ctx.strokeStyle = baseColor + "60";
  ctx.lineWidth = radius * 0.1;
  ctx.beginPath();
  ctx.arc(x, y, radius + radius * 0.05, 0, Math.PI * 2);
  ctx.stroke();

  // Selection ring
  if (isSelected) {
    ctx.strokeStyle = "#d4a843";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(x, y, radius + 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.restore();
}

export default function GalaxyMap({ currentEra, onPlanetSelect, selectedPlanet }: GalaxyMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bgImageRef = useRef<HTMLImageElement | null>(null);
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 0, zoom: 1 });
  const [hoveredPlanet, setHoveredPlanet] = useState<Planet | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [cameraStart, setCameraStart] = useState({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number; dist?: number; camX?: number; camY?: number } | null>(null);

  // Load background image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = galaxyMapUrl;
    img.onload = () => {
      bgImageRef.current = img;
    };
  }, []);

  // Convert planet world coords (0-1) to canvas pixel coords
  const worldToCanvas = useCallback((wx: number, wy: number, cW: number, cH: number) => {
    return { x: wx * cW, y: wy * cH };
  }, []);

  // Convert screen coords to world coords accounting for camera
  const screenToWorld = useCallback((sx: number, sy: number, cam: Camera, cW: number, cH: number) => {
    const wx = ((sx - cW / 2) / cam.zoom + cam.x + cW / 2) / cW;
    const wy = ((sy - cH / 2) / cam.zoom + cam.y + cH / 2) / cH;
    return { x: wx, y: wy };
  }, []);

  // Convert world coords to screen coords
  const worldToScreen = useCallback((wx: number, wy: number, cam: Camera, cW: number, cH: number) => {
    const px = wx * cW;
    const py = wy * cH;
    const sx = (px - cam.x - cW / 2) * cam.zoom + cW / 2;
    const sy = (py - cam.y - cH / 2) * cam.zoom + cH / 2;
    return { x: sx, y: sy };
  }, []);

  // Main render loop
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

      // Clear
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#08090e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      const cam = camera;

      // Draw background galaxy image
      if (bgImageRef.current) {
        ctx.save();
        const img = bgImageRef.current;
        const imgAspect = img.width / img.height;
        const canvasAspect = W / H;
        
        let imgW: number, imgH: number;
        if (imgAspect > canvasAspect) {
          imgH = H;
          imgW = H * imgAspect;
        } else {
          imgW = W;
          imgH = W / imgAspect;
        }

        // Image centered, then apply camera transform
        const baseX = (W - imgW) / 2;
        const baseY = (H - imgH) / 2;
        
        // Apply camera: translate to center, scale, translate back with offset
        ctx.translate(W / 2, H / 2);
        ctx.scale(cam.zoom, cam.zoom);
        ctx.translate(-W / 2 - cam.x, -H / 2 - cam.y);
        
        ctx.globalAlpha = 0.85;
        ctx.drawImage(img, baseX, baseY, imgW, imgH);
        ctx.restore();
      }

      // Draw subtle star field (static, behind camera transform)
      ctx.save();
      ctx.globalAlpha = 0.3;
      const starSeed = 42;
      for (let i = 0; i < 150; i++) {
        const hash = (starSeed * (i + 1) * 2654435761) >>> 0;
        const sx = (hash % Math.round(W));
        const sy = ((hash >> 8) % Math.round(H));
        const brightness = 0.3 + (hash % 100) / 100 * 0.7;
        const twinkle = Math.sin(timeRef.current * 0.02 + i * 0.5) * 0.3 + 0.7;
        ctx.fillStyle = `rgba(200,210,240,${brightness * twinkle})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 0.5 + (hash % 3) * 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Draw segmentum boundary lines
      ctx.save();
      ctx.globalAlpha = 0.25;
      ctx.setLineDash([8, 6]);
      segmentumBoundaries.forEach(seg => {
        const center = worldToScreen(seg.centerX, seg.centerY, cam, W, H);
        const rx = seg.radiusX * W * cam.zoom;
        const ry = seg.radiusY * H * cam.zoom;
        ctx.strokeStyle = seg.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(center.x, center.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Label
        ctx.fillStyle = "#4a6a4a";
        const fontSize = Math.max(9, Math.min(12, 11 * cam.zoom));
        ctx.font = `${fontSize}px 'Cinzel', serif`;
        ctx.textAlign = "center";
        ctx.globalAlpha = 0.35;
        ctx.fillText(seg.name, center.x, center.y - ry - 8);
        ctx.globalAlpha = 0.25;
      });
      ctx.setLineDash([]);
      ctx.restore();

      // Get active faction presences for current era
      const activePresences = getActivePresences(currentEra);

      // Draw The Great Rift (era 12+)
      if (currentEra >= 12) {
        ctx.save();
        ctx.globalAlpha = 0.3 + Math.sin(timeRef.current * 0.015) * 0.1;
        const steps = 30;
        ctx.lineWidth = 14 * cam.zoom;
        ctx.lineCap = "round";
        
        for (let pass = 0; pass < 3; pass++) {
          const width = (18 - pass * 5) * cam.zoom;
          const alpha = 0.15 + pass * 0.1;
          ctx.lineWidth = width;
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = pass === 2 ? "#ff2050" : pass === 1 ? "#c01040" : "#800020";
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const wx = 0.08 + t * 0.84;
            const wy = 0.40 + Math.sin(t * Math.PI * 2.5 + timeRef.current * 0.008 + pass * 0.3) * 0.04;
            const pt = worldToScreen(wx, wy, cam, W, H);
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw planets
      planets.forEach(planet => {
        const pos = worldToScreen(planet.x, planet.y, cam, W, H);
        const baseRadius = (5 + planet.size * 4) * Math.max(0.7, cam.zoom * 0.8);
        const isSelected = selectedPlanet?.id === planet.id;
        const isHovered = hoveredPlanet?.id === planet.id;

        if (pos.x < -60 || pos.x > W + 60 || pos.y < -60 || pos.y > H + 60) return;

        drawPlanet3D(ctx, pos.x, pos.y, baseRadius, planet.color, isSelected, isHovered, timeRef.current, planet.id);

        // Planet name label
        const showLabel = cam.zoom > 0.7 || isSelected || isHovered || planet.size >= 1.5;
        if (showLabel) {
          ctx.save();
          ctx.fillStyle = isSelected ? "#d4a843" : isHovered ? "#c0c0c0" : "#777777";
          const fontSize = Math.max(8, Math.min(12, 10 * cam.zoom));
          ctx.font = `${isSelected || isHovered ? 'bold ' : ''}${fontSize}px 'Cinzel', serif`;
          ctx.textAlign = "center";
          ctx.globalAlpha = isSelected || isHovered ? 1 : Math.min(0.8, cam.zoom * 0.6);
          ctx.fillText(planet.name, pos.x, pos.y + baseRadius + 12);
          ctx.restore();
        }
      });

      // Draw faction emblems
      activePresences.forEach((presence: FactionPresence) => {
        const faction = getFactionById(presence.factionId);
        const planet = getPlanetById(presence.planetId);
        if (!faction || !planet) return;

        const pos = worldToScreen(planet.x, planet.y, cam, W, H);
        if (pos.x < -60 || pos.x > W + 60 || pos.y < -60 || pos.y > H + 60) return;

        const baseRadius = (5 + planet.size * 4) * Math.max(0.7, cam.zoom * 0.8);
        
        const planetPresences = activePresences.filter(p => p.planetId === planet.id);
        const idx = planetPresences.indexOf(presence);
        const total = planetPresences.length;
        
        const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
        const emblemDist = baseRadius + 10 * Math.max(0.7, cam.zoom * 0.8);
        const emblemX = pos.x + Math.cos(angle) * emblemDist;
        const emblemY = pos.y + Math.sin(angle) * emblemDist;
        const emblemSize = Math.max(6, 9 * cam.zoom);

        const alpha = presence.strength === "major" ? 0.9 :
                      presence.strength === "contested" ? 0.5 + Math.sin(timeRef.current * 0.05) * 0.3 :
                      0.5;

        drawFactionEmblem(ctx, faction.id, emblemX, emblemY, emblemSize, faction.color, alpha);
      });

      // Tooltip for hovered planet
      if (hoveredPlanet && !isDragging) {
        const pos = worldToScreen(hoveredPlanet.x, hoveredPlanet.y, cam, W, H);
        
        const planetFactions = activePresences
          .filter(p => p.planetId === hoveredPlanet.id)
          .map(p => {
            const f = getFactionById(p.factionId);
            return f ? `${f.name} (${p.strength})` : "";
          })
          .filter(Boolean);

        const lines = [
          hoveredPlanet.name,
          hoveredPlanet.description,
          `Segmentum ${hoveredPlanet.segmentum}`,
          ...(planetFactions.length > 0 ? ["", "Factions:"] : []),
          ...planetFactions,
        ];

        ctx.save();
        ctx.font = "11px 'Cinzel', serif";
        const maxW = Math.max(...lines.map(l => ctx.measureText(l).width)) + 28;
        const tooltipH = lines.length * 17 + 18;

        let tx = pos.x + 20;
        let ty = pos.y - 20;
        tx = Math.min(tx, W - maxW - 10);
        ty = Math.max(ty - tooltipH, 10);

        ctx.fillStyle = "rgba(10, 12, 18, 0.94)";
        ctx.strokeStyle = "#d4a84340";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(tx, ty, maxW, tooltipH, 4);
        ctx.fill();
        ctx.stroke();

        lines.forEach((line, i) => {
          ctx.fillStyle = i === 0 ? "#d4a843" : i < 3 ? "#999" : "#777";
          ctx.font = i === 0 ? "bold 11px 'Cinzel', serif" : "10px 'Cinzel', serif";
          ctx.textAlign = "left";
          ctx.fillText(line, tx + 14, ty + 16 + i * 17);
        });
        ctx.restore();
      }

      // Era label overlay
      const currentEraData = eras[currentEra];
      if (currentEraData) {
        ctx.save();
        ctx.fillStyle = currentEraData.color;
        ctx.font = "bold 13px 'Cinzel', serif";
        ctx.textAlign = "left";
        ctx.globalAlpha = 0.5;
        ctx.fillText(`${currentEraData.name}  ·  ${currentEraData.year}`, 14, 24);
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [camera, currentEra, selectedPlanet, hoveredPlanet, isDragging, worldToScreen]);

  // Handle resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Mouse handlers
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
    const W = rect.width;
    const H = rect.height;

    if (isDragging) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      setCamera(prev => ({
        ...prev,
        x: cameraStart.x - dx / prev.zoom,
        y: cameraStart.y - dy / prev.zoom,
      }));
      return;
    }

    // Hit test planets
    let found: Planet | null = null;
    for (const planet of planets) {
      const pos = worldToScreen(planet.x, planet.y, camera, W, H);
      const radius = (5 + planet.size * 4) * Math.max(0.7, camera.zoom * 0.8);
      const dist = Math.sqrt((mx - pos.x) ** 2 + (my - pos.y) ** 2);
      if (dist < radius + 10) {
        found = planet;
        break;
      }
    }

    setHoveredPlanet(found);
    if (canvas) canvas.style.cursor = found ? "pointer" : isDragging ? "grabbing" : "grab";
  }, [isDragging, dragStart, cameraStart, camera, worldToScreen]);

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    const wasDragging = isDragging && (
      Math.abs(e.clientX - dragStart.x) > 5 || Math.abs(e.clientY - dragStart.y) > 5
    );
    setIsDragging(false);

    if (!wasDragging && hoveredPlanet) {
      onPlanetSelect(hoveredPlanet);
    }
  }, [isDragging, dragStart, hoveredPlanet, onPlanetSelect]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.92 : 1.08;
    setCamera(prev => ({
      ...prev,
      zoom: Math.max(0.4, Math.min(6, prev.zoom * delta)),
    }));
  }, []);

  // Touch handlers
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY, camX: camera.x, camY: camera.y };
      setIsDragging(true);
    } else if (e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      touchStartRef.current = {
        x: (t1.clientX + t2.clientX) / 2,
        y: (t1.clientY + t2.clientY) / 2,
        dist,
        camX: camera.x,
        camY: camera.y,
      };
    }
  }, [camera]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    if (e.touches.length === 1 && touchStartRef.current && !touchStartRef.current.dist) {
      const touch = e.touches[0];
      const dx = touch.clientX - touchStartRef.current.x;
      const dy = touch.clientY - touchStartRef.current.y;
      setCamera(prev => ({
        ...prev,
        x: (touchStartRef.current?.camX ?? 0) - dx / prev.zoom,
        y: (touchStartRef.current?.camY ?? 0) - dy / prev.zoom,
      }));
    } else if (e.touches.length === 2 && touchStartRef.current?.dist) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const scale = dist / touchStartRef.current.dist;
      setCamera(prev => ({
        ...prev,
        zoom: Math.max(0.4, Math.min(6, prev.zoom * scale)),
      }));
      touchStartRef.current.dist = dist;
    }
  }, []);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    touchStartRef.current = null;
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
      onTouchEnd={handleTouchEnd}
    />
  );
}
