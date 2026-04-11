import { useRef, useEffect, useState, useCallback } from "react";
import { eras } from "../data/galaxyData";

interface TimelineSliderProps {
  currentEra: number;
  onEraChange: (era: number) => void;
}

export default function TimelineSlider({ currentEra, onEraChange }: TimelineSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);
  const isDraggingTrack = useRef(false);
  const dragStartX = useRef(0);
  const scrollStartOffset = useRef(0);

  // Auto-scroll to current era
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const eraWidth = 140;
    const targetScroll = currentEra * eraWidth - container.clientWidth / 2 + eraWidth / 2;
    setScrollOffset(Math.max(0, targetScroll));
  }, []);

  const handleEraClick = useCallback((eraId: number) => {
    if (!isDraggingTrack.current) {
      onEraChange(eraId);
    }
  }, [onEraChange]);

  // Track horizontal drag scrolling
  const handleTrackMouseDown = useCallback((e: React.MouseEvent) => {
    isDraggingTrack.current = false;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    scrollStartOffset.current = scrollOffset;
  }, [scrollOffset]);

  const handleTrackMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 5) isDraggingTrack.current = true;
    const container = containerRef.current;
    if (!container) return;
    const maxScroll = Math.max(0, eras.length * 140 - container.clientWidth);
    setScrollOffset(Math.max(0, Math.min(maxScroll, scrollStartOffset.current - dx)));
  }, [isDragging]);

  const handleTrackMouseUp = useCallback(() => {
    setIsDragging(false);
    setTimeout(() => { isDraggingTrack.current = false; }, 50);
  }, []);

  // Touch handlers
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    isDraggingTrack.current = false;
    setIsDragging(true);
    dragStartX.current = e.touches[0].clientX;
    scrollStartOffset.current = scrollOffset;
  }, [scrollOffset]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - dragStartX.current;
    if (Math.abs(dx) > 5) isDraggingTrack.current = true;
    const container = containerRef.current;
    if (!container) return;
    const maxScroll = Math.max(0, eras.length * 140 - container.clientWidth);
    setScrollOffset(Math.max(0, Math.min(maxScroll, scrollStartOffset.current - dx)));
  }, [isDragging]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    setTimeout(() => { isDraggingTrack.current = false; }, 50);
  }, []);

  return (
    <div className="relative w-full select-none" style={{ height: "110px" }}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08090e] via-[#0c0e14] to-transparent pointer-events-none" />
      
      {/* Top fade line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4a84330] to-transparent" />

      {/* Era label */}
      <div className="absolute top-2 left-4 z-10">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#d4a843] opacity-60" style={{ fontFamily: "'Cinzel', serif" }}>
          Imperial Timeline
        </span>
      </div>

      {/* Scrollable track */}
      <div
        ref={containerRef}
        className="absolute bottom-0 left-0 right-0 overflow-hidden cursor-grab active:cursor-grabbing"
        style={{ height: "85px" }}
        onMouseDown={handleTrackMouseDown}
        onMouseMove={handleTrackMouseMove}
        onMouseUp={handleTrackMouseUp}
        onMouseLeave={handleTrackMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={trackRef}
          className="flex items-end h-full"
          style={{
            transform: `translateX(-${scrollOffset}px)`,
            width: `${eras.length * 140 + 40}px`,
            paddingLeft: "20px",
            paddingRight: "20px",
            transition: isDragging ? "none" : "transform 0.3s ease-out",
          }}
        >
          {eras.map((era) => {
            const isActive = era.id === currentEra;
            const isPast = era.id < currentEra;

            return (
              <div
                key={era.id}
                className="flex-shrink-0 flex flex-col items-center justify-end cursor-pointer group"
                style={{ width: "140px", height: "100%" }}
                onClick={() => handleEraClick(era.id)}
                data-testid={`era-${era.id}`}
              >
                {/* Era name */}
                <span
                  className="text-[10px] text-center px-2 leading-tight mb-1 transition-all duration-200"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: isActive ? era.color : isPast ? "#555" : "#444",
                    fontWeight: isActive ? 700 : 400,
                    maxWidth: "130px",
                    opacity: isActive ? 1 : 0.7,
                  }}
                >
                  {era.name}
                </span>

                {/* Year */}
                <span
                  className="text-[8px] mb-2 transition-all duration-200"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: isActive ? "#d4a843" : "#444",
                  }}
                >
                  {era.year}
                </span>

                {/* Tick mark and dot */}
                <div className="relative flex flex-col items-center">
                  <div
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? 12 : 6,
                      height: isActive ? 12 : 6,
                      backgroundColor: isActive ? era.color : isPast ? "#333" : "#222",
                      boxShadow: isActive ? `0 0 12px ${era.color}80, 0 0 24px ${era.color}40` : "none",
                    }}
                  />
                  <div
                    className="mt-1"
                    style={{
                      width: "1px",
                      height: isActive ? "16px" : "8px",
                      backgroundColor: isActive ? era.color + "80" : "#222",
                    }}
                  />
                </div>

                {/* Connection line */}
                <div
                  className="w-full"
                  style={{
                    height: "2px",
                    background: isPast
                      ? `linear-gradient(to right, ${era.color}40, ${era.color}20)`
                      : isActive
                      ? `linear-gradient(to right, ${era.color}60, ${era.color}30)`
                      : "#181a22",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Scroll indicators */}
      {scrollOffset > 10 && (
        <div className="absolute left-0 bottom-0 w-12 h-20 bg-gradient-to-r from-[#08090e] to-transparent pointer-events-none z-10" />
      )}
      <div className="absolute right-0 bottom-0 w-12 h-20 bg-gradient-to-l from-[#08090e] to-transparent pointer-events-none z-10" />
    </div>
  );
}
