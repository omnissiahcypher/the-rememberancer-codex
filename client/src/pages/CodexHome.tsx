import type { ReactNode } from "react";
import { useLocation } from "wouter";
import { Swords, Map, Users, BookOpen, Palette, ChevronRight } from "lucide-react";

const standalone =
  typeof window !== "undefined" &&
  (window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true);

export default function CodexHome() {
  const [, setLocation] = useLocation();

  return (
    <div className="codex-screen flex flex-col justify-center overflow-y-auto" style={{ background: "#06070c" }} data-testid="codex-home">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-6 px-5 py-8 sm:py-12">
        <header>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#d4a843]/70" style={{ fontFamily: "'Cinzel', serif" }}>
            Personal atlas
          </p>
          <h1 className="mt-2 text-2xl font-bold leading-tight text-[#d4a843] sm:text-3xl" style={{ fontFamily: "'Cinzel', serif" }}>
            The Rememberancer Codex
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-400">
            Battles, campaigns, and the long war, kept in one place you can open from a home screen.
          </p>
        </header>

        <button
          type="button"
          onClick={() => setLocation("/battles")}
          className="group rounded-xl border border-[#d4a843]/40 bg-[#d4a843]/10 px-4 py-4 text-left transition-colors hover:bg-[#d4a843]/15 active:bg-[#d4a843]/20"
          data-testid="home-battles"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-black/40 border border-[#d4a843]/30">
              <Swords size={22} className="text-[#d4a843]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-bold text-[#f0e2b6]" style={{ fontFamily: "'Cinzel', serif" }}>
                Battles & Campaigns
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-gray-400">
                The galaxy map, the timeline, and why each war mattered.
              </span>
            </span>
            <ChevronRight size={18} className="flex-shrink-0 text-[#d4a843]/80" />
          </div>
        </button>

        <div className="grid grid-cols-2 gap-3">
          <HubTile
            testId="home-map"
            icon={<Map size={18} className="text-[#d4a843]" />}
            title="Era Map"
            detail="The ages of the Imperium"
            onClick={() => setLocation("/map")}
          />
          <HubTile
            testId="home-dossiers"
            icon={<Users size={18} className="text-[#d4a843]" />}
            title="Dossiers"
            detail="People of the long war"
            onClick={() => setLocation("/dossiers")}
          />
          <HubTile
            testId="home-factions"
            icon={<BookOpen size={18} className="text-[#d4a843]" />}
            title="Legions"
            detail="Chapters and kindreds"
            onClick={() => setLocation("/factions")}
          />
          <HubTile
            testId="home-gallery"
            icon={<Palette size={18} className="text-[#6b8cce]" />}
            title="The Louvre"
            detail="Art of the setting"
            onClick={() => setLocation("/gallery")}
          />
        </div>

        {!standalone && (
          <p className="text-[11px] leading-relaxed text-gray-500" data-testid="install-hint">
            On iPhone, open the Share menu and choose Add to Home Screen. The Codex then opens full screen, and stays available offline after this first visit.
          </p>
        )}
      </div>
    </div>
  );
}

function HubTile({
  testId,
  icon,
  title,
  detail,
  onClick,
}: {
  testId: string;
  icon: ReactNode;
  title: string;
  detail: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[88px] flex-col items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-left hover:bg-white/[0.06] active:bg-white/10"
      data-testid={testId}
    >
      {icon}
      <span>
        <span className="block text-sm text-[#f0e2b6]" style={{ fontFamily: "'Cinzel', serif" }}>{title}</span>
        <span className="block text-[10px] text-gray-500">{detail}</span>
      </span>
    </button>
  );
}
