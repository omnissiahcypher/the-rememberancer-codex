import { useState, useMemo } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";
import { galleryArtworks, type GalleryArtwork } from "../data/galleryData";
import { getPublicImageUrl } from "../lib/imageUtils";

const categoryColors: Record<string, string> = {
  battle: "#c73030",
  portrait: "#d4a843",
  landscape: "#4a7ab5",
  fleet: "#4fc1e0",
  horror: "#9b30ff",
  heroic: "#d4a843",
  tragic: "#8b3a62",
};

const categoryLabels: Record<string, string> = {
  battle: "Battle",
  portrait: "Portrait",
  landscape: "Landscape",
  fleet: "Fleet",
  horror: "Horror",
  heroic: "Heroic",
  tragic: "Tragic",
};

interface ArtGalleryProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ArtGallery({ isOpen, onClose }: ArtGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const filteredArtworks = useMemo(() => {
    if (!selectedCategory) return galleryArtworks;
    return galleryArtworks.filter(a => a.category === selectedCategory);
  }, [selectedCategory]);

  const categories = useMemo(() => {
    const cats = new Set(galleryArtworks.map(a => a.category));
    return Array.from(cats);
  }, []);

  if (!isOpen) return null;

  const selectedArtwork = selectedIndex !== null ? filteredArtworks[selectedIndex] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)", paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="w-full h-full flex flex-col">
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 flex-shrink-0">
          {selectedArtwork ? (
            <button
              onClick={() => { setSelectedIndex(null); setIsExpanded(false); }}
              className="flex items-center gap-1 text-sm hover:opacity-80 transition-opacity"
              style={{ color: "#6b8cce", fontFamily: "'Cinzel', serif" }}
              data-testid="gallery-back"
            >
              <ChevronLeft size={16} />
              Gallery
            </button>
          ) : (
            <h2
              className="text-sm sm:text-base font-bold tracking-wider"
              style={{ color: "#6b8cce", fontFamily: "'Cinzel', serif" }}
            >
              The Louvre — Art of the 41st Millennium
            </h2>
          )}
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded transition-colors"
            data-testid="close-gallery"
          >
            <X size={16} color="#666" />
          </button>
        </div>

        {selectedArtwork ? (
          /* ── Detail View ── */
          <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row">
            {/* Image */}
            <div
              className={`relative flex items-center justify-center bg-black ${isExpanded ? "flex-1" : "lg:w-2/3"} min-h-[300px]`}
              onClick={() => setIsExpanded(!isExpanded)}
              style={{ cursor: "pointer" }}
            >
              <img
                src={getPublicImageUrl(selectedArtwork.imageUrl)}
                alt={selectedArtwork.title}
                className="max-w-full max-h-full object-contain"
                style={{ maxHeight: isExpanded ? "calc(100vh - 60px)" : "calc(100vh - 200px)" }}
                data-testid="gallery-detail-image"
              />
              <button
                className="absolute top-3 right-3 p-2 bg-black/50 rounded hover:bg-black/70 transition-colors"
                onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
              >
                {isExpanded ? <Minimize2 size={16} color="#888" /> : <Maximize2 size={16} color="#888" />}
              </button>
              {/* Navigation arrows */}
              {selectedIndex !== null && selectedIndex > 0 && (
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedIndex(selectedIndex - 1); }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
                  data-testid="gallery-prev"
                >
                  <ChevronLeft size={20} color="#888" />
                </button>
              )}
              {selectedIndex !== null && selectedIndex < filteredArtworks.length - 1 && (
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedIndex(selectedIndex + 1); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
                  data-testid="gallery-next"
                >
                  <ChevronRight size={20} color="#888" />
                </button>
              )}
            </div>

            {/* Info Panel */}
            {!isExpanded && (
              <div className="lg:w-1/3 p-4 sm:p-6 overflow-y-auto border-t lg:border-t-0 lg:border-l border-white/10" style={{ background: "#0a0c14" }}>
                <h3
                  className="text-base sm:text-lg font-bold mb-1"
                  style={{ color: "#d4a843", fontFamily: "'Cinzel', serif" }}
                  data-testid="gallery-detail-title"
                >
                  {selectedArtwork.title}
                </h3>

                <div className="flex items-center gap-2 mb-4">
                  {selectedArtwork.artist && (
                    <p className="text-xs text-gray-400">
                      by {selectedArtwork.artist}
                    </p>
                  )}
                  <span
                    className="text-[9px] px-2 py-0.5 rounded-full"
                    style={{
                      background: selectedArtwork.isOfficial ? "#d4a84320" : "#6b8cce20",
                      color: selectedArtwork.isOfficial ? "#d4a843" : "#6b8cce",
                      border: `1px solid ${selectedArtwork.isOfficial ? "#d4a84330" : "#6b8cce30"}`,
                    }}
                  >
                    {selectedArtwork.isOfficial ? "Official" : "Fan Art"}
                  </span>
                </div>

                <div className="flex gap-1.5 mb-4 flex-wrap">
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full"
                    style={{
                      background: (categoryColors[selectedArtwork.category] || "#888") + "20",
                      color: categoryColors[selectedArtwork.category] || "#888",
                      border: `1px solid ${(categoryColors[selectedArtwork.category] || "#888")}30`,
                    }}
                  >
                    {categoryLabels[selectedArtwork.category] || selectedArtwork.category}
                  </span>
                  {selectedArtwork.era && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
                      {selectedArtwork.era}
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">{selectedArtwork.description}</p>

                {/* Navigation hint */}
                <div className="mt-6 pt-4 border-t border-white/5">
                  <p className="text-[10px] text-gray-600 text-center">
                    {selectedIndex !== null ? `${selectedIndex + 1} of ${filteredArtworks.length}` : ""}
                    {" — click image to expand"}
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ── Grid View ── */
          <>
            {/* Category Filters */}
            <div className="px-4 sm:px-6 py-2 flex gap-1.5 overflow-x-auto border-b border-white/5 flex-shrink-0">
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap transition-colors"
                style={{
                  background: !selectedCategory ? "#6b8cce20" : "transparent",
                  color: !selectedCategory ? "#6b8cce" : "#666",
                  border: `1px solid ${!selectedCategory ? "#6b8cce40" : "#ffffff10"}`,
                }}
                data-testid="gallery-filter-all"
              >
                All ({galleryArtworks.length})
              </button>
              {categories.map(cat => {
                const count = galleryArtworks.filter(a => a.category === cat).length;
                const active = selectedCategory === cat;
                const color = categoryColors[cat] || "#888";
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(active ? null : cat)}
                    className="text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap transition-colors"
                    style={{
                      background: active ? color + "20" : "transparent",
                      color: active ? color : "#666",
                      border: `1px solid ${active ? color + "40" : "#ffffff10"}`,
                    }}
                    data-testid={`gallery-filter-${cat}`}
                  >
                    {categoryLabels[cat] || cat} ({count})
                  </button>
                );
              })}
            </div>

            {/* Art Grid */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {filteredArtworks.map((artwork, i) => (
                  <button
                    key={artwork.id}
                    onClick={() => setSelectedIndex(i)}
                    className="group relative aspect-[3/4] rounded-lg overflow-hidden border border-white/5 hover:border-white/20 transition-all"
                    data-testid={`gallery-artwork-${artwork.id}`}
                  >
                    <img
                      src={getPublicImageUrl(artwork.imageUrl)}
                      alt={artwork.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {/* Title overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                      <p
                        className="text-[10px] sm:text-xs font-medium truncate"
                        style={{ color: "#d4a843", fontFamily: "'Cinzel', serif" }}
                      >
                        {artwork.title}
                      </p>
                      {artwork.artist && (
                        <p className="text-[9px] text-gray-400 truncate">{artwork.artist}</p>
                      )}
                    </div>
                    {/* Category badge */}
                    <div className="absolute top-2 right-2">
                      <span
                        className="text-[8px] px-1.5 py-0.5 rounded-full"
                        style={{
                          background: "rgba(0,0,0,0.6)",
                          color: categoryColors[artwork.category] || "#888",
                          border: `1px solid ${(categoryColors[artwork.category] || "#888")}40`,
                        }}
                      >
                        {categoryLabels[artwork.category]}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
