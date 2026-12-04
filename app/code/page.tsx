import Image from "next/image";
import { Section } from "@/components/Section";
import { AnimatedCard } from "@/components/AnimatedCard";
import { BASE_PATH } from "@/lib/constants";
import { Route, Eye, Workflow, Gauge, Lightbulb, ShieldCheck, Crosshair, Database } from "lucide-react";

const fsm = ["IDLE", "ALIGN", "SPINUP", "LAUNCH"];

const teleop = [
  { icon: Crosshair, title: "Self-Aligning", text: "Driver holds a button, the FSM moves to ALIGN, and a Limelight PD loop corrects heading before handing control back." },
  { icon: Gauge, title: "Auto-RPM", text: "Once aligned, the shooter PIDF spins up to the RPM our regression calculates. The driver only triggers the launch." },
  { icon: ShieldCheck, title: "Stall Protection", text: "The intake watches motor current. When it detects a stall it cuts power, which fixed the burned motor problem from early in the season." },
  { icon: Eye, title: "Vision & Manual Modes", text: "BACK toggles modes. Manual mode still grabs a distance-based RPM snapshot from the Limelight at the moment of the shot." },
  { icon: Lightbulb, title: "RGB Lock Light", text: "A goBILDA RGB LED fades from red to green with alignment error and turns fully green inside the 0.9° deadband." },
  { icon: Database, title: "Shot Data Logging", text: "Manual shots log the exact velocity target, giving us RPM-at-distance data that built and validated the shooter model." },
];

const milestones = [
  { m: "Pathing upgrade", s: "Linear OpMode → PedroPathing", r: "Faster, non-blocking cycles in the 30 s autonomous" },
  { m: "Vision lock", s: "Limelight 3A + PD alignment loop", r: "Higher accuracy, fewer missed shots" },
  { m: "Logic maturity", s: "Full robot control moved to an FSM", r: "No more partial-execution errors" },
];

export default function CodePage() {
  return (
    <>
      <div className="pt-32 pb-16 bg-slate-950 border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Code &amp; Control</h1>
          <p className="text-xl text-slate-400">How our software turns sensors into points: pathing, vision and a state machine that holds up under match pressure.</p>
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-sm text-blue-200">
            <span className="font-semibold">Last season&apos;s robot:</span> everything on this page is from our 2025–26 DECODE code.
          </div>
          <p className="text-[11px] text-slate-500 mt-3">Our 2026–27 BIOBUZZ software is still being built and will be added later in the season.</p>
        </div>
      </div>

      <Section title="Finite State Machine" subtitle="DECODE 2025–26: the whole robot ran on states, not a long list of steps">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {fsm.map((st, i) => (
            <div key={st} className="flex items-center gap-3">
              <div className="px-6 py-4 rounded-2xl bg-slate-950 border border-blue-500/40 text-white font-mono font-bold tracking-wider shadow-lg shadow-blue-500/10">{st}</div>
              {i < fsm.length - 1 && <span className="text-blue-500 text-2xl">→</span>}
            </div>
          ))}
          <span className="text-slate-500 text-sm font-mono">↺ back to IDLE</span>
        </div>
        <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-slate-950 text-slate-300">
              <tr><th className="p-4 text-left">Linear OpMode</th><th className="p-4 text-left text-blue-400">Our FSM</th></tr>
            </thead>
            <tbody className="text-slate-400">
              <tr className="border-t border-white/5"><td className="p-4">Steps run in order and block</td><td className="p-4">States run without blocking</td></tr>
              <tr className="border-t border-white/5"><td className="p-4">Hard to interrupt mid-action</td><td className="p-4">Clean transitions at any point</td></tr>
              <tr className="border-t border-white/5"><td className="p-4">Difficult to debug</td><td className="p-4">Each state is isolated and testable</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section darker title="Autonomous Pathing" subtitle="PedroPathing + goBILDA Pinpoint odometry">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10">
            <Image src={`${BASE_PATH}/site/auto-paths.jpg`} alt="Four autonomous paths drawn on the field" fill className="object-cover" />
          </div>
          <div className="space-y-6">
            <div className="flex gap-4">
              <Route className="w-8 h-8 text-blue-500 shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Four autonomous routines</h3>
                <p className="text-slate-400">Two start near the GOAL and two in the back LAUNCH ZONE, so we can match whatever our alliance partner runs. Each routine can score up to 12 artifacts.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Workflow className="w-8 h-8 text-blue-500 shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Why PedroPathing</h3>
                <p className="text-slate-400">In testing it stayed more precise than Roadrunner at high acceleration and corrected better when bumped mid-path. It recalculates the movement vector every loop.</p>
              </div>
            </div>
            <div className="bg-slate-900 rounded-xl p-4 font-mono text-sm text-[#E2EDFA] overflow-x-auto border border-white/5">
              <code>follower.followPath(scorePreload);</code>
            </div>
            <div className="text-slate-400 text-sm"><span className="text-white font-semibold">Best auto:</span> 29 points, averaging toward a consistent 20+.</div>
          </div>
        </div>
      </Section>

      <Section title="Vision & Shooter Math" subtitle="Limelight 3A does three jobs">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <AnimatedCard delay={0}>
            <h3 className="text-lg font-bold text-white mb-2">Distance from target area</h3>
            <p className="text-slate-400 text-sm">We logged the target area (ta) at known distances and fit a power regression, so the robot can work backward from ta to distance.</p>
          </AnimatedCard>
          <AnimatedCard delay={0.1}>
            <h3 className="text-lg font-bold text-white mb-2">Distance → RPM</h3>
            <p className="text-slate-400 text-sm mb-3">A second regression turns that distance into flywheel speed:</p>
            <div className="bg-slate-950 rounded-lg p-3 font-mono text-sm text-[#E2EDFA]">RPM = 8.54 × distance + 1718.6</div>
          </AnimatedCard>
          <AnimatedCard delay={0.2}>
            <h3 className="text-lg font-bold text-white mb-2">PD alignment</h3>
            <p className="text-slate-400 text-sm">Horizontal angle (tx) is the error. Tuned to kP 0.02, kD 0.003, 0.9° deadband and 0.4 max power. When tx is inside the deadband the FSM moves to SPINUP.</p>
          </AnimatedCard>
        </div>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[436/280] rounded-3xl overflow-hidden border border-white/10">
            <Image src={`${BASE_PATH}/site/led-lock.jpg`} alt="Robot LED glowing green when locked on the goal" fill className="object-cover" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">What testing taught us</h3>
            <p className="text-slate-400 leading-relaxed">When we compared the PD loop to manual aiming with the LED, our experienced drivers lined up faster by hand. So the PD loop became a fallback and a consistency tool for newer drivers and high-pressure matches, instead of something forced on every shot.</p>
          </div>
        </div>
      </Section>

      <Section darker title="Teleop Highlights" subtitle="Small features that make drivers faster">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teleop.map((t, i) => (
            <AnimatedCard key={t.title} delay={(i % 3) * 0.1}>
              <t.icon className="w-7 h-7 text-blue-500 mb-3" />
              <h3 className="text-lg font-bold text-white mb-2">{t.title}</h3>
              <p className="text-slate-400 text-sm">{t.text}</p>
            </AnimatedCard>
          ))}
        </div>
      </Section>

      <Section title="DECODE Software Milestones">
        <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-slate-950 text-slate-300">
              <tr><th className="p-4 text-left">Milestone</th><th className="p-4 text-left">What we built</th><th className="p-4 text-left">Result</th></tr>
            </thead>
            <tbody className="text-slate-400">
              {milestones.map((m) => (
                <tr key={m.m} className="border-t border-white/5"><td className="p-4 text-white font-semibold">{m.m}</td><td className="p-4">{m.s}</td><td className="p-4">{m.r}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
