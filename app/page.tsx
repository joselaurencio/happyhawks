import Link from "next/link";
import Image from "next/image";
import { asset, BASE_PATH } from "@/lib/constants";
import { socialStats as socialData, STATS_SOURCE } from "@/lib/socialStats";
import { ArrowRight, Trophy, Users, Eye, Calendar, Award, MonitorPlay, Clapperboard, Megaphone, Download, Plane } from "lucide-react";
import { Section } from "@/components/Section";
import { AnimatedCard } from "@/components/AnimatedCard";

import { HeroCarousel } from "@/components/HeroCarousel";

const stats = [
  { icon: Users, value: "2× Inspire", label: "Award Winner (2025 & 2026)" },
  { icon: Trophy, value: "81.25", label: "2025–26 OPR" },
  { icon: Award, value: "Top 12%", label: "2025–26 Global Rank (941st)" },
  { icon: Eye, value: "4-1-0", label: "2025–26 Qual Record" },
];

const socialIcons = { followers: Megaphone, views: Eye, top: Clapperboard, subs: MonitorPlay };
const socialStats = socialData.map((s) => ({ ...s, icon: socialIcons[s.key] }));

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-950">
        <HeroCarousel />
        
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-slate-950/30 to-slate-950 z-10"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay z-10"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <div className="relative group/logo">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl shadow-blue-500/20 ring-4 ring-[#052680]/40 transition-transform group-hover/logo:scale-105">
                  <Image src={asset("images/logo.jpeg")} alt="Happy Hawks Logo" width={144} height={144} className="object-cover w-full h-full" />
                </div>
                <span className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 translate-y-full opacity-0 group-hover/logo:opacity-100 transition-all duration-300 whitespace-nowrap px-4 py-2 rounded-xl bg-slate-950/95 border border-blue-500/30 text-xs font-medium text-blue-300 shadow-xl shadow-blue-500/20 backdrop-blur-xl">
                  Sharp talons. Sharper code. 🦅
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-[#E2EDFA]/30 text-[#E2EDFA] mb-8 font-medium text-sm">
              <Trophy className="w-4 h-4" />
              <span>FTC Team #24813 · BIOBUZZ 2026–27 Season</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white via-slate-200 to-slate-500">
              Happy Hawks
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Innovating through robotics, outreach, and STEM leadership. Building the future one line of code at a time.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/robot"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-slate-950 font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
              >
                View Our Robot
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="/portfolio"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 border border-white/10 text-white font-bold text-lg hover:bg-slate-800 transition-colors flex items-center justify-center"
              >
                View Our Portfolio
              </Link>
              <Link 
                href="/sponsors"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 border border-[#E2EDFA]/30 text-[#E2EDFA] font-bold text-lg hover:bg-slate-800 transition-colors flex items-center justify-center"
              >
                Sponsor Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Section darker className="border-t border-white/5 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <AnimatedCard key={stat.label} delay={i * 0.1} className="text-center p-8 bg-slate-950">
              <stat.icon className="w-8 h-8 mx-auto text-blue-500 mb-4" />
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-slate-400 font-medium text-sm uppercase tracking-wider">{stat.label}</div>
            </AnimatedCard>
          ))}
        </div>
      </Section>

      {/* Robot Reveal */}
      <Section title="Meet the Robot" subtitle="A look at our BIOBUZZ robot design">
        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <div>
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/10 bg-slate-950">
              <video src={`${BASE_PATH}/videos/robot-reveal.mp4`} poster={`${BASE_PATH}/videos/robot-reveal-poster.jpg`} autoPlay muted loop playsInline className="w-full h-auto block" />
            </div>
            <p className="text-center text-[11px] text-slate-500 mt-2">Blender render</p>
          </div>
          <div>
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/10 bg-slate-950">
              <video src={`${BASE_PATH}/videos/robot-higgsfield.mp4`} poster={`${BASE_PATH}/videos/robot-higgsfield-poster.jpg`} autoPlay muted loop playsInline className="w-full h-auto block" />
            </div>
            <p className="text-center text-[11px] text-slate-500 mt-2">Higgsfield AI animation</p>
          </div>
        </div>
        <p className="text-center text-[11px] text-slate-500 mt-4">Both are animations of our CAD model.</p>
      </Section>

      {/* Social Impact Stats */}
      <Section title="Sharing STEM With the World" subtitle="Our online community keeps growing">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 md:p-12 text-center border border-white/10">
          <h2 className="text-3xl font-bold text-white mb-4">Impact Beyond the Competition</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
            We publish free tutorials, match breakdowns, and CAD designs to help teams everywhere build and learn.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {socialStats.map((stat, i) => (
              <div key={stat.label} className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/20">
                <stat.icon className="w-8 h-8 mx-auto text-white mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-blue-200 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="text-[11px] leading-snug text-blue-200/70 max-w-3xl mx-auto mt-6">{STATS_SOURCE}</p>
        </div>
      </Section>

      {/* About Preview */}
      <Section title="Who We Are" subtitle="Mission and Values">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-white">More than just robots.</h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              The Happy Hawks are dedicated to spreading the message of FIRST and inspiring the next generation of engineers and leaders. We believe in innovation, leadership, outreach, and collaboration.
            </p>
            <Link href="/about" className="text-blue-500 font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
              Learn about our team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative rounded-2xl aspect-square overflow-hidden flex flex-col justify-end p-6">
              <Image src={asset("images/gallery/img_9498_55210224254_o.jpg")} alt="Innovation" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              <div className="relative font-bold text-white text-xl">Innovation</div>
            </div>
            <div className="relative rounded-2xl aspect-square overflow-hidden flex flex-col justify-end p-6 translate-y-8">
              <Image src={asset("images/gallery/img_0244_55210219559_o.jpg")} alt="Leadership" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              <div className="relative font-bold text-white text-xl">Leadership</div>
            </div>
            <div className="relative rounded-2xl aspect-square overflow-hidden flex flex-col justify-end p-6">
              <Image src={asset("images/gallery/55208981042_35dc2c11ee_o.jpg")} alt="Outreach" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              <div className="relative font-bold text-white text-xl">Outreach</div>
            </div>
            <div className="relative rounded-2xl aspect-square overflow-hidden flex flex-col justify-end p-6 translate-y-8">
              <Image src={asset("images/gallery/img_0359_55209079672_o.jpg")} alt="Collaboration" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
              <div className="relative font-bold text-white text-xl">Collaboration</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Robot & Performance Preview */}
      <Section darker title="Engineering & Performance" subtitle="Data-driven success">
        <div className="bg-slate-900 rounded-3xl p-1 border border-white/10 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-12 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-white mb-4">DECODE Season Excellence (2025–26)</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Our latest robot features an optimized overhang intake and Limelight RPM regression, leading to an incredible 81.25 OPR, 2nd place out of 21 teams, and our second straight Inspire Award.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> PedroPathing Autonomous
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Finite State Machines
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> 81.25 OPR & Top 12% Global Rank
                </li>
              </ul>
              <div className="flex gap-4">
                <Link href="/robot" className="px-6 py-3 rounded-lg bg-white/10 text-white font-medium hover:bg-white/20 transition-colors w-fit text-sm">
                  Technical Specs
                </Link>
                <Link href="/performance" className="px-6 py-3 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 font-medium hover:bg-blue-600/30 transition-colors w-fit text-sm">
                  View Performance Stats
                </Link>
              </div>
            </div>
            <div className="bg-slate-950 min-h-[400px] relative rounded-r-2xl overflow-hidden flex items-center justify-center border-l border-white/5">
              <Image 
                src={asset("images/robot.png")} 
                alt="FTC Robot Render" 
                fill 
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Sponsor CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl border border-[#E2EDFA]/20 bg-gradient-to-br from-[#052680]/60 to-slate-900 p-8 md:p-12">
          <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/60 border border-[#E2EDFA]/30 text-[#E2EDFA] text-xs font-semibold uppercase tracking-wider mb-4">
                <Plane className="w-3.5 h-3.5" /> April 10–11, 2027 · Apopka, FL
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Help us fly to the 2027 championship.</h2>
              <p className="text-slate-300 text-lg max-w-2xl">
                Our 2026–27 goal is $13,100 for the robot, the practice field and the trip to the Adventist Robotics Championship at Forest Lake Academy. Sponsor levels start at $250.
              </p>
            </div>
            <div className="flex flex-col gap-3 min-w-[240px]">
              <a
                href={`${BASE_PATH}/Happy_Hawks_Sponsorship_Packet.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-950 font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-5 h-5" /> Sponsorship Packet
              </a>
              <Link href="/sponsors" className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold flex items-center justify-center gap-2 transition-colors">
                Sponsor Levels <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
