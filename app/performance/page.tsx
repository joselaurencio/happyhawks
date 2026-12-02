import { Section } from "@/components/Section";
import { AnimatedCard } from "@/components/AnimatedCard";
import { Trophy, TrendingUp, Medal, Star, Award, Target, Clock } from "lucide-react";
import LiveTeamWidget from "@/components/LiveTeamWidget";

const timeline = [
  { event: "Rookie Season (CENTERSTAGE)", date: "April 2024", desc: "Competed in our first Adventist Robotics FTC Championship at Forest Lake Academy. Placed Rank 11 and won 2nd place for both the Think and Control Awards.", status: "completed" },
  { event: "Into The Deep Season", date: "April 2025", desc: "Returned to the Adventist Robotics League Championship. Improved performance significantly, finishing Rank 8 and winning our first Inspire Award.", status: "completed" },
  { event: "DECODE Season", date: "April 2026", desc: "Our strongest season yet — 81.25 OPR, Rank 2 at the Adventist Robotics Championship, Finalist Alliance, the FIRST Leadership Award, and our second straight Inspire Award.", status: "completed" },
  { event: "BIOBUZZ Season (2026-2027)", date: "Championship · April 10–11, 2027", desc: "Season underway. Building and tuning our BIOBUZZ robot, training drivers, and refining autonomous routines for the Adventist Robotics Championship at Forest Lake Academy.", status: "upcoming" },
];

export default function Performance() {
  return (
    <>
      <div className="pt-32 pb-16 bg-slate-950 border-b border-white/5 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#052680]/30 via-slate-950 to-slate-950" />
        
        <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-[#E2EDFA]/30 text-[#E2EDFA] mb-6 font-medium text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>Consistent Competitive Growth</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Performance Statistics</h1>
          <p className="text-xl text-slate-400">
            A data-driven look at our competitive trajectory across seasons, highlighting our continuous improvement in OPR, global rankings, and award recognition.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-12">
        <LiveTeamWidget />
      </div>

      {/* LAST SEASON: DECODE */}
      <Section title="DECODE Season (2025–26)" subtitle="Our strongest performance yet at the Adventist Robotics Championship">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <AnimatedCard delay={0} className="bg-gradient-to-br from-[#052680]/40 to-slate-900 border-[#E2EDFA]/20">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#E2EDFA]/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-[#E2EDFA]" />
              </div>
              <div>
                <div className="text-3xl font-bold text-white">81.25</div>
                <div className="text-sm text-slate-400">Offensive Power Rating (OPR)</div>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard delay={0.1} className="bg-gradient-to-br from-[#052680]/40 to-slate-900 border-[#E2EDFA]/20">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#E2EDFA]/10 flex items-center justify-center">
                <Medal className="w-6 h-6 text-[#E2EDFA]" />
              </div>
              <div>
                <div className="text-3xl font-bold text-white">Top 12%</div>
                <div className="text-sm text-slate-400">Global Rank (941st)</div>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard delay={0.2} className="bg-gradient-to-br from-[#052680]/40 to-slate-900 border-[#E2EDFA]/20">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#E2EDFA]/10 flex items-center justify-center">
                <Star className="w-6 h-6 text-[#E2EDFA]" />
              </div>
              <div>
                <div className="text-3xl font-bold text-white">4-1-0</div>
                <div className="text-sm text-slate-400">Qualifying Record</div>
              </div>
            </div>
          </AnimatedCard>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900 rounded-2xl border border-white/5 p-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Trophy className="w-6 h-6 text-[#E2EDFA]" />
              Season Awards
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#E2EDFA] shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-white">Inspire Award Winner (Back-to-Back)</div>
                  <div className="text-sm text-slate-400">FTC&apos;s top award, recognizing excellence across all aspects of FIRST Tech Challenge. Our second Inspire Award in a row.</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#E2EDFA] shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-white">Finalist Alliance 1st Pick</div>
                  <div className="text-sm text-slate-400">Chosen for superior robot performance and reliability.</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#E2EDFA] shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-white">FIRST Leadership Award</div>
                  <div className="text-sm text-slate-400">Won by team captain Jose Laurencio Soriano for exceptional team leadership. <span className="text-xs text-slate-500">(FIRST lists league-level winners as Semi-Finalists.)</span></div>
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-slate-900 rounded-2xl border border-white/5 p-8 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-white mb-4">Growth Analysis</h3>
            <p className="text-slate-300 leading-relaxed">
              Our OPR jumped from 30.26 last year to an incredible 81.25 this season. This 168% increase in scoring power is a direct result of our new Finite State Machine architecture, PedroPathing integration, and rapid 3D-printed iterations on our intake mechanism.
            </p>
          </div>
        </div>
      </Section>

      {/* PAST SEASONS */}
      <Section darker title="Past Seasons" subtitle="The foundation of our success">
        <div className="space-y-8 max-w-4xl mx-auto">
          {/* Into the Deep */}
          <AnimatedCard delay={0} className="border-l-4 border-l-[#E2EDFA]">
            <div className="md:flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Into The Deep (2024)</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">OPR: 30.26</span>
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">Top 12% Endgame</span>
                </div>
              </div>
              <div className="bg-[#052680]/20 text-[#E2EDFA] px-4 py-2 rounded-lg font-bold border border-[#E2EDFA]/20 inline-block mt-4 md:mt-0">
                Inspire Award Winner
              </div>
            </div>
            <p className="text-slate-400 mt-2">
              Our sophomore season saw us double our offensive capabilities and establish the strong outreach and business programs that earned us our first Inspire Award.
            </p>
          </AnimatedCard>

          {/* Centerstage */}
          <AnimatedCard delay={0.1} className="border-l-4 border-l-slate-700">
            <div className="md:flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Centerstage (2023)</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">OPR: 13.75</span>
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">Rookie Year</span>
                </div>
              </div>
              <div className="space-y-2 mt-4 md:mt-0 text-right">
                <div className="bg-slate-800 text-slate-300 px-4 py-2 rounded-lg font-bold border border-white/5 inline-block ml-2">
                  Control Award (2nd)
                </div>
                <div className="bg-slate-800 text-slate-300 px-4 py-2 rounded-lg font-bold border border-white/5 inline-block ml-2">
                  Think Award (2nd)
                </div>
              </div>
            </div>
            <p className="text-slate-400 mt-2">
              Our rookie year laid the groundwork. We focused heavily on learning proper engineering documentation (Think Award) and experimenting with sensor-based programming (Control Award).
            </p>
          </AnimatedCard>
        </div>
      </Section>

      {/* CHAMPIONSHIP TIMELINE */}
      <Section title="Championship Timeline">
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
          <div className="space-y-12">
            {timeline.map((item, i) => (
              <div key={item.event} className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="flex-1 w-full">
                  <AnimatedCard delay={i * 0.1}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                        item.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        item.status === 'active' ? 'bg-blue-500/20 text-blue-400 animate-pulse' :
                        'bg-slate-800 text-slate-500'
                      }`}>
                        {item.status}
                      </span>
                      <span className="text-slate-500 text-xs font-mono">{item.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.event}</h3>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </AnimatedCard>
                </div>
                <div className="relative z-10">
                  <div className={`w-8 h-8 rounded-full border-4 border-slate-950 flex items-center justify-center ${
                    item.status === 'completed' ? 'bg-green-500' :
                    item.status === 'active' ? 'bg-blue-500' :
                    'bg-slate-800'
                  }`}>
                    {item.status === 'completed' && <Clock className="w-4 h-4 text-white" />}
                  </div>
                </div>
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
