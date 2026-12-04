"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { BASE_PATH } from "@/lib/constants";

const SEASONS: Record<string, string[]> = {
  "2526": [
  "Cover", "Team Members & Roles", "Team Members & Roles", "Team Overview & Vision",
  "Outreach & Marketing", "Outreach & Engagement", "Mentors", "Engineering Design Process",
  "Intake Development", "Shooter Development", "General Optimization", "Motion Control & Pathing",
  "Sensors & Vision", "Shooter System", "Architecture & Teleop", "Closing & Connect",
  ],
  "2425": [
    "Cover", "Team Members & Roles", "Outreach & Community", "Business & Marketing",
    "Team History & Achievements", "Robot Design", "Claw Design Evolution", "Intake Design Evolution",
    "Intake Design Evolution", "Robot Design", "Software & Programming", "Software & Programming",
    "Software & Programming", "CAD Images", "Lessons Learned", "Future Vision & Expansion",
  ],
};


export function PortfolioPages({ season = "2526" }: { season?: string }) {
  const PAGES = SEASONS[season];
  const src = (i: number) => (`${BASE_PATH}/portfolio-pages/portfolio-${season}/p${String(i + 1).padStart(2, "0")}.jpg`);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : Math.min(PAGES.length - 1, o + 1)));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : Math.max(0, o - 1)));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, PAGES.length]);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {PAGES.map((title, i) => (
          <button
            key={i}
            onClick={() => setOpen(i)}
            className="group text-left bg-slate-900 rounded-2xl border border-white/10 p-2 hover:border-blue-500/60 hover:-translate-y-1 transition-all"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(i)} alt={`Portfolio page ${i + 1}: ${title}`} loading="lazy" className="w-full rounded-xl aspect-[7/10] object-cover" />
            <div className="px-2 pt-3 pb-1">
              <div className="text-[11px] text-slate-500">Page {i + 1}</div>
              <div className="text-sm font-semibold text-white group-hover:text-blue-400">{title}</div>
            </div>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur flex items-center justify-center p-4" onClick={() => setOpen(null)}>
          <button aria-label="Close" className="absolute top-5 right-5 text-white/80 hover:text-white" onClick={() => setOpen(null)}>
            <X className="w-8 h-8" />
          </button>
          <button aria-label="Previous page" disabled={open === 0} className="absolute left-2 md:left-8 text-white/80 hover:text-white disabled:opacity-20" onClick={(e) => { e.stopPropagation(); setOpen(Math.max(0, open - 1)); }}>
            <ChevronLeft className="w-10 h-10" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src(open)} alt={`Portfolio page ${open + 1}`} className="max-h-[92vh] max-w-full rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()} />
          <button aria-label="Next page" disabled={open === PAGES.length - 1} className="absolute right-2 md:right-8 text-white/80 hover:text-white disabled:opacity-20" onClick={(e) => { e.stopPropagation(); setOpen(Math.min(PAGES.length - 1, open + 1)); }}>
            <ChevronRight className="w-10 h-10" />
          </button>
          <div className="absolute bottom-4 text-sm text-slate-400">{open + 1} / {PAGES.length} · {PAGES[open]}</div>
        </div>
      )}
    </>
  );
}
