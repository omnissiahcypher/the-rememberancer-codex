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
import { renderProceduralGalaxy, renderGreatRift, applyPerspective } from "./ProceduralGalaxy";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

// Lazy-load region data
let _regionsCache: typeof import("../data/galaxyRegions") | null = null;
async function getRegionData() {
  if (!_regionsCache) {
    _regionsCache = await import("../data/galaxyRegions");
  }
  return _regionsCache;
}

interface GalaxyMapProps {
  currentEra: number;
  onPlanetSelect: (planet: Planet | null) => void;
  selectedPlanet: Planet | null;
  onOpenSubFactions: () => void;
  /** Battle markers drawn on the existing galaxy. Omit to keep the original map. */
  battleMarkers?: MapMarker[];
  campaignArcs?: MapArc[];
  onMarkerSelect?: (id: string) => void;
  /** Default true. Battles view hides planets so markers stay readable. */
  showPlanets?: boolean;
  showFactionEmblems?: boolean;
  /** undefined keeps the built-in era label; null hides it; a string replaces it. */
  eraLabelOverride?: string | null;
  /** Recenters the camera when token changes. */
  focusRequest?: { x: number; y: number; token: number } | null;
}

interface Camera {
  x: number;
  y: number;
  zoom: number;
}

export interface MapMarker {
  id: string;
  x: number;
  y: number;
  color: string;
  /** Relative size, typically 1–5. */
  size: number;
  label?: string;
  pulse?: boolean;
  selected?: boolean;
  badge?: string;
}

export interface MapArc {
  id: string;
  color: string;
  points: { x: number; y: number }[];
  label?: string;
}

export function markerScreenRadius(size: number, zoom: number) {
  return (2.5 + size * 1.7) * Math.max(0.7, zoom * 0.8);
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

  // Slow spinning surface texture
  ctx.globalAlpha = 0.15;
  const seed = planetId.charCodeAt(0) * 137 + planetId.charCodeAt(1) * 37;
  for (let i = 0; i < 6; i++) {
    // Slow spinning: time * 0.008 gives gentle rotation
    const ang = (seed + i * 60 + time * 0.008 * (60 + (seed % 40))) * (Math.PI / 180);
    const d = radius * 0.38 * ((i % 3 + 1) / 3);
    const px = x + Math.cos(ang) * d;
    const py = y + Math.sin(ang) * d;
    // Only draw spots within the planet circle
    const dist = Math.hypot(px - x, py - y);
    if (dist < radius * 0.85) {
      ctx.fillStyle = i % 2 === 0 ? `rgba(${lr},${lg},${lb},0.25)` : `rgba(${dr},${dg},${db},0.35)`;
      ctx.beginPath();
      ctx.arc(px, py, radius * (0.1 + (i % 3) * 0.07), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Specular highlight
  const specGrad = ctx.createRadialGradient(lx, ly, 0, lx, ly, radius * 0.55);
  specGrad.addColorStop(0, "rgba(255,255,255,0.35)");
  specGrad.addColorStop(0.5, "rgba(255,255,255,0.05)");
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

// Renders faction territory boundaries as semi-transparent shaded areas
function drawTerritories(
  ctx: CanvasRenderingContext2D,
  territories: Array<{ factionId: string; points: { x: number; y: number }[]; opacity: number }>,
  currentEra: number,
  width: number,
  height: number,
  camX: number,
  camY: number,
  zoom: number
) {
  territories.forEach(terr => {
    const faction = getFactionById(terr.factionId);
    if (!faction) return;
    
    const screenPoints = terr.points.map(p => 
      applyPerspective(p.x, p.y, width, height, camX, camY, zoom)
    );
    
    if (screenPoints.length < 3) return;
    
    // Check if any point is on screen
    const anyVisible = screenPoints.some(p => p.x > -200 && p.x < width + 200 && p.y > -200 && p.y < height + 200);
    if (!anyVisible) return;
    
    ctx.save();
    
    // Draw filled territory with gradient
    ctx.globalAlpha = terr.opacity * 0.12;
    ctx.fillStyle = faction.color;
    ctx.beginPath();
    
    // Use quadratic curves for smooth organic boundaries
    if (screenPoints.length >= 3) {
      ctx.moveTo(
        (screenPoints[0].x + screenPoints[screenPoints.length - 1].x) / 2,
        (screenPoints[0].y + screenPoints[screenPoints.length - 1].y) / 2
      );
      for (let i = 0; i < screenPoints.length; i++) {
        const next = screenPoints[(i + 1) % screenPoints.length];
        const midX = (screenPoints[i].x + next.x) / 2;
        const midY = (screenPoints[i].y + next.y) / 2;
        ctx.quadraticCurveTo(screenPoints[i].x, screenPoints[i].y, midX, midY);
      }
    }
    ctx.closePath();
    ctx.fill();
    
    // Draw border
    ctx.globalAlpha = terr.opacity * 0.35;
    ctx.strokeStyle = faction.color;
    ctx.lineWidth = Math.max(1, 1.5 * zoom);
    ctx.setLineDash([6 * zoom, 4 * zoom]);
    ctx.stroke();
    ctx.setLineDash([]);
    
    ctx.restore();
  });
}

// Draw region name labels
function drawRegionLabels(
  ctx: CanvasRenderingContext2D,
  regions: Array<{ name: string; x: number; y: number; fontSize: number; color: string; showInEras: number[] }>,
  currentEra: number,
  width: number,
  height: number,
  camX: number,
  camY: number,
  zoom: number
) {
  regions.forEach(region => {
    // Check era visibility
    if (!region.showInEras.includes(-1) && !region.showInEras.includes(currentEra)) return;
    
    const pos = applyPerspective(region.x, region.y, width, height, camX, camY, zoom);
    
    if (pos.x < -100 || pos.x > width + 100 || pos.y < -100 || pos.y > height + 100) return;
    
    const baseFontSize = 9 * region.fontSize;
    const fontSize = Math.max(6, baseFontSize * zoom);
    
    // Only show smaller labels when zoomed in enough
    if (region.fontSize < 0.8 && zoom < 0.8) return;
    
    ctx.save();
    ctx.font = `${fontSize}px 'Cinzel', serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = region.color;
    ctx.globalAlpha = Math.min(0.5, zoom * 0.3 + 0.1) * (region.fontSize > 1.0 ? 1.2 : 0.8);
    
    // Text shadow for readability
    ctx.shadowColor = "rgba(0,0,0,0.8)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    ctx.fillText(region.name, pos.x, pos.y);
    ctx.restore();
  });
}

export default function GalaxyMap({
  currentEra,
  onPlanetSelect,
  selectedPlanet,
  onOpenSubFactions: _onOpenSubFactions,
  battleMarkers,
  campaignArcs,
  onMarkerSelect,
  showPlanets = true,
  showFactionEmblems = true,
  eraLabelOverride,
  focusRequest,
}: GalaxyMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 0, zoom: 1 });
  const [hoveredPlanet, setHoveredPlanet] = useState<Planet | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [cameraStart, setCameraStart] = useState({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef(0);
  const touchRef = useRef<{ x: number; y: number; dist?: number; cX?: number; cY?: number } | null>(null);
  const regionDataRef = useRef<{
    regions: Array<{ name: string; x: number; y: number; fontSize: number; color: string; showInEras: number[] }>;
    territories: Array<{ factionId: string; eraRanges: { startEra: number; endEra: number }[]; points: { x: number; y: number }[]; opacity: number }>;
  } | null>(null);
  const overlayRef = useRef({
    markers: [] as MapMarker[],
    arcs: [] as MapArc[],
    showPlanets: true,
    showEmblems: true,
    eraLabelOverride: undefined as string | null | undefined,
  });
  overlayRef.current = {
    markers: battleMarkers ?? [],
    arcs: campaignArcs ?? [],
    showPlanets,
    showEmblems: showFactionEmblems,
    eraLabelOverride,
  };
  const hoverMarkerRef = useRef<string | null>(null);
  const onMarkerSelectRef = useRef(onMarkerSelect);
  onMarkerSelectRef.current = onMarkerSelect;

  // Load region data
  useEffect(() => {
    getRegionData().then(mod => {
      regionDataRef.current = {
        regions: mod.galaxyRegions,
        territories: mod.factionTerritories,
      };
    });
  }, []);

  // World-to-screen transform using perspective
  const w2s = useCallback((wx: number, wy: number, cam: Camera, W: number, H: number) => {
    return applyPerspective(wx, wy, W, H, cam.x, cam.y, cam.zoom);
  }, []);

  // Zoom controls
  const handleZoomIn = useCallback(() => {
    setCamera(prev => ({ ...prev, zoom: Math.min(8, prev.zoom * 1.3) }));
  }, []);
  const handleZoomOut = useCallback(() => {
    setCamera(prev => ({ ...prev, zoom: Math.max(0.3, prev.zoom / 1.3) }));
  }, []);
  const handleZoomReset = useCallback(() => {
    setCamera({ x: 0, y: 0, zoom: 1 });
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

      // Procedural galaxy background (with perspective built in)
      renderProceduralGalaxy(ctx, W, H, cam.x, cam.y, cam.zoom, timeRef.current);

      // Faction territories (drawn under planets)
      if (regionDataRef.current) {
        const activeTerritories = regionDataRef.current.territories.filter(t => 
          t.eraRanges.some(r => {
            if (r.startEra > currentEra) return false;
            if (r.endEra === -1) return r.startEra <= currentEra;
            return r.startEra <= currentEra && r.endEra >= currentEra;
          })
        );
        drawTerritories(ctx, activeTerritories, currentEra, W, H, cam.x, cam.y, cam.zoom);
      }

      // Segmentum boundaries
      ctx.save();
      ctx.globalAlpha = 0.15;
      ctx.setLineDash([6, 5]);
      segmentumBoundaries.forEach(seg => {
        // Draw ellipse boundary with perspective
        const numPoints = 48;
        ctx.strokeStyle = "#3a6a3a";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i <= numPoints; i++) {
          const angle = (i / numPoints) * Math.PI * 2;
          const fx = seg.centerX + Math.cos(angle) * seg.radiusX;
          const fy = seg.centerY + Math.sin(angle) * seg.radiusY;
          const pt = w2s(fx, fy, cam, W, H);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.stroke();
        
        // Segmentum label
        const labelPos = w2s(seg.centerX, seg.centerY - seg.radiusY - 0.02, cam, W, H);
        ctx.fillStyle = "#3a6a3a";
        ctx.font = `${Math.max(8, 10 * cam.zoom)}px 'Cinzel', serif`;
        ctx.textAlign = "center";
        ctx.globalAlpha = 0.3;
        ctx.fillText(seg.name, labelPos.x, labelPos.y);
        ctx.globalAlpha = 0.15;
      });
      ctx.setLineDash([]);
      ctx.restore();

      // Region name labels
      if (regionDataRef.current) {
        drawRegionLabels(ctx, regionDataRef.current.regions, currentEra, W, H, cam.x, cam.y, cam.zoom);
      }

      // Great Rift (era 12+)
      if (currentEra >= 12) {
        renderGreatRift(ctx, W, H, cam.x, cam.y, cam.zoom, timeRef.current);
      }

      // Active presences for this era
      const activePresences = getActivePresences(currentEra);
      const overlay = overlayRef.current;

      // Draw planets
      if (overlay.showPlanets) planets.forEach(planet => {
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
          ctx.shadowColor = "rgba(0,0,0,0.8)";
          ctx.shadowBlur = 3;
          ctx.fillText(planet.name, pos.x, pos.y + baseR + 11);
          ctx.restore();
        }
      });

      // Faction emblems (era-specific) - only show factions that are present at this era
      if (overlay.showEmblems) activePresences.forEach((pr: FactionPresence) => {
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

      // Campaign arcs, under the markers
      overlay.arcs.forEach(arc => {
        if (arc.points.length < 2) return;
        const screen = arc.points.map(p => w2s(p.x, p.y, cam, W, H));
        ctx.save();
        ctx.strokeStyle = arc.color;
        ctx.lineWidth = Math.max(1.25, 1.6 * Math.min(cam.zoom, 1.4));
        ctx.globalAlpha = 0.82;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -(timeRef.current * 0.35);
        ctx.beginPath();
        ctx.moveTo(screen[0].x, screen[0].y);
        for (let i = 0; i < screen.length - 1; i++) {
          const a = screen[i];
          const b = screen[i + 1];
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const bend = Math.min(36, len * 0.18);
          ctx.quadraticCurveTo(mx + (-dy / len) * bend, my + (dx / len) * bend, b.x, b.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        const tail = screen[screen.length - 2];
        const head = screen[screen.length - 1];
        const ang = Math.atan2(head.y - tail.y, head.x - tail.x);
        ctx.fillStyle = arc.color;
        ctx.beginPath();
        ctx.moveTo(head.x, head.y);
        ctx.lineTo(head.x - Math.cos(ang - 0.45) * 11, head.y - Math.sin(ang - 0.45) * 11);
        ctx.lineTo(head.x - Math.cos(ang + 0.45) * 11, head.y - Math.sin(ang + 0.45) * 11);
        ctx.closePath();
        ctx.fill();
        if (arc.label) {
          const mid = screen[Math.floor(screen.length / 2)];
          ctx.globalAlpha = 0.9;
          ctx.font = `${Math.max(9, 11 * Math.min(cam.zoom, 1.3))}px 'Cinzel', serif`;
          ctx.textAlign = "center";
          ctx.lineWidth = 3;
          ctx.strokeStyle = "rgba(6,7,12,0.85)";
          ctx.strokeText(arc.label, mid.x, mid.y - 10);
          ctx.fillText(arc.label, mid.x, mid.y - 10);
        }
        ctx.restore();
      });

      const hoveredMarkerId = hoverMarkerRef.current;
      overlay.markers.forEach(marker => {
        const pos = w2s(marker.x, marker.y, cam, W, H);
        if (pos.x < -40 || pos.x > W + 40 || pos.y < -40 || pos.y > H + 40) return;
        const radius = markerScreenRadius(marker.size, cam.zoom);
        const hovered = hoveredMarkerId === marker.id;
        const selected = !!marker.selected;
        ctx.save();
        if (marker.pulse || selected) {
          const pulse = radius + 6 + ((timeRef.current * 0.15) % 16);
          ctx.globalAlpha = marker.pulse ? 0.35 : 0.2;
          ctx.strokeStyle = marker.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, pulse, 0, Math.PI * 2);
          ctx.stroke();
        }
        const glow = ctx.createRadialGradient(pos.x, pos.y, radius * 0.2, pos.x, pos.y, radius * 2.4);
        glow.addColorStop(0, marker.color + "aa");
        glow.addColorStop(1, marker.color + "00");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, radius * 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = marker.color;
        ctx.globalAlpha = hovered || selected ? 1 : 0.92;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(6,7,12,0.55)";
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, Math.max(1.5, radius * 0.38), 0, Math.PI * 2);
        ctx.fill();
        if (selected || hovered) {
          ctx.strokeStyle = "#d4a843";
          ctx.lineWidth = 1.5;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, radius + 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        if (marker.badge && (selected || hovered || cam.zoom > 1.15)) {
          ctx.fillStyle = "#f4efe2";
          ctx.font = `bold ${Math.max(8, radius)}px 'Cinzel', serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(marker.badge, pos.x, pos.y);
          ctx.textBaseline = "alphabetic";
        }
        const showLabel = marker.label && (selected || hovered || marker.pulse || cam.zoom >= 2.2);
        if (showLabel && marker.label) {
          ctx.fillStyle = selected || hovered ? "#f4efe2" : "#c8c2b4";
          ctx.font = `${selected || hovered ? "bold " : ""}${Math.max(8, 10 * Math.min(cam.zoom, 1.3))}px 'Cinzel', serif`;
          ctx.textAlign = "center";
          ctx.shadowColor = "rgba(0,0,0,0.9)";
          ctx.shadowBlur = 4;
          ctx.fillText(marker.label, pos.x, pos.y + radius + 12);
        }
        ctx.restore();
      });

      // Tooltip
      if (overlay.showPlanets && hoveredPlanet && !isDragging) {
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
      const eraLabel = overlay.eraLabelOverride === null
        ? null
        : overlay.eraLabelOverride ?? (era ? `${era.name}  ·  ${era.year}` : null);
      if (eraLabel) {
        ctx.save();
        ctx.fillStyle = era?.color ?? "#d4a843";
        ctx.font = "bold 12px 'Cinzel', serif";
        ctx.globalAlpha = 0.45;
        ctx.shadowColor = "rgba(0,0,0,0.8)";
        ctx.shadowBlur = 3;
        ctx.fillText(eraLabel, 12, 22);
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
    const markers = overlayRef.current.markers;
    let markerHit: string | null = null;
    for (let i = markers.length - 1; i >= 0; i--) {
      const m = markers[i];
      const pos = w2s(m.x, m.y, camera, W, H);
      const r = Math.max(22, markerScreenRadius(m.size, camera.zoom) + 8);
      if (Math.hypot(mx - pos.x, my - pos.y) < r) { markerHit = m.id; break; }
    }
    hoverMarkerRef.current = markerHit;
    if (markerHit) {
      if (hoveredPlanet) setHoveredPlanet(null);
      canvas.style.cursor = "pointer";
      return;
    }
    if (!overlayRef.current.showPlanets) {
      if (hoveredPlanet) setHoveredPlanet(null);
      canvas.style.cursor = "grab";
      return;
    }
    let found: Planet | null = null;
    for (const p of planets) {
      const pos = w2s(p.x, p.y, camera, W, H);
      const r = (4 + p.size * 4) * Math.max(0.6, camera.zoom * 0.8);
      if (Math.hypot(mx - pos.x, my - pos.y) < r + 10) { found = p; break; }
    }
    setHoveredPlanet(found);
    canvas.style.cursor = found ? "pointer" : "grab";
  }, [isDragging, dragStart, cameraStart, camera, w2s, hoveredPlanet]);

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    const wasDrag = isDragging && (Math.abs(e.clientX - dragStart.x) > 5 || Math.abs(e.clientY - dragStart.y) > 5);
    setIsDragging(false);
    if (wasDrag) return;
    const markerId = hoverMarkerRef.current;
    if (markerId && onMarkerSelectRef.current) {
      onMarkerSelectRef.current(markerId);
      return;
    }
    if (hoveredPlanet && overlayRef.current.showPlanets) onPlanetSelect(hoveredPlanet);
  }, [isDragging, dragStart, hoveredPlanet, onPlanetSelect]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setCamera(prev => ({ ...prev, zoom: Math.max(0.3, Math.min(8, prev.zoom * (e.deltaY > 0 ? 0.92 : 1.08))) }));
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    const start = touchRef.current;
    setIsDragging(false);
    touchRef.current = null;
    if (!start || start.dist) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    if (Math.hypot(touch.clientX - start.x, touch.clientY - start.y) > 10) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = touch.clientX - rect.left;
    const my = touch.clientY - rect.top;
    const markers = overlayRef.current.markers;
    for (let i = markers.length - 1; i >= 0; i--) {
      const m = markers[i];
      const pos = w2s(m.x, m.y, camera, rect.width, rect.height);
      const r = Math.max(24, markerScreenRadius(m.size, camera.zoom) + 8);
      if (Math.hypot(mx - pos.x, my - pos.y) < r) {
        onMarkerSelectRef.current?.(m.id);
        return;
      }
    }
  }, [camera, w2s]);

  useEffect(() => {
    if (!focusRequest) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;
    const cosT = Math.cos(0.48);
    const perspX = focusRequest.x;
    const perspY = 0.5 + (focusRequest.y - 0.5) * cosT;
    const narrow = rect.width < 700;
    const targetZoom = narrow ? 1.2 : 1.55;
    setCamera(prev => ({
      x: perspX * rect.width - rect.width / 2,
      y: perspY * rect.height - rect.height / 2,
      zoom: Math.min(narrow ? 1.8 : 2.8, Math.max(prev.zoom, targetZoom)),
    }));
  }, [focusRequest?.token]);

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
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full touch-none"
        style={{ display: "block", cursor: "grab" }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => { setIsDragging(false); setHoveredPlanet(null); hoverMarkerRef.current = null; }}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        data-testid="galaxy-canvas"
      />
      
      {/* Zoom controls - simple +/- buttons */}
      <div className="absolute bottom-3 right-3 flex flex-col gap-1.5 z-10">
        <button
          onClick={handleZoomIn}
          className="w-8 h-8 flex items-center justify-center rounded transition-all hover:bg-white/10"
          style={{
            background: "rgba(12,14,20,0.85)",
            border: "1px solid rgba(212,168,67,0.15)",
            color: "#888",
          }}
          data-testid="galaxy-zoom-in"
        >
          <ZoomIn size={14} />
        </button>
        <button
          onClick={handleZoomOut}
          className="w-8 h-8 flex items-center justify-center rounded transition-all hover:bg-white/10"
          style={{
            background: "rgba(12,14,20,0.85)",
            border: "1px solid rgba(212,168,67,0.15)",
            color: "#888",
          }}
          data-testid="galaxy-zoom-out"
        >
          <ZoomOut size={14} />
        </button>
        <button
          onClick={handleZoomReset}
          className="w-8 h-8 flex items-center justify-center rounded transition-all hover:bg-white/10"
          style={{
            background: "rgba(12,14,20,0.85)",
            border: "1px solid rgba(212,168,67,0.15)",
            color: "#666",
          }}
          data-testid="galaxy-zoom-reset"
        >
          <RotateCcw size={12} />
        </button>
      </div>
    </div>
  );
}
