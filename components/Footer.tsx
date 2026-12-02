"use client";

import Link from "next/link";
import { Code, Mail } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { BASE_PATH } from "@/lib/constants";

export function Footer() {
  const handleYearClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const banner = document.createElement("div");
    banner.textContent = "🦅 FLA-AP!";
    banner.style.cssText = "position:fixed;top:20%;left:50%;transform:translateX(-50%);z-index:9999;font-size:3rem;font-weight:900;color:#60a5fa;pointer-events:none;animation:hawkFlap 1s ease-in-out infinite;";
    document.body.appendChild(banner);
    setTimeout(() => banner.remove(), 1400);
  };

  return (
    <footer className="bg-slate-950 border-t border-white/10 mt-auto pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">Happy Hawks</h3>
            <p className="text-slate-400 mb-6 max-w-md">
              FTC Team #24813. Innovating through robotics, outreach, and STEM leadership. 
              Inspiring the next generation of engineers.
            </p>
            <div className="flex gap-4">
              <Link href="https://www.instagram.com/shcarobotics/" target="_blank" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:bg-slate-800 transition-colors">
                <InstagramIcon className="w-5 h-5" />
              </Link>
              <Link href="https://github.com/HappyHawks" target="_blank" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:bg-slate-800 transition-colors">
                <Code className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/about" className="hover:text-blue-500 transition-colors">About Us</Link></li>
              <li><Link href="/robot" className="hover:text-blue-500 transition-colors">Our Robot</Link></li>
              <li><Link href="/outreach" className="hover:text-blue-500 transition-colors">Outreach</Link></li>
              <li><Link href="/sponsors" className="hover:text-blue-500 transition-colors">Sponsors</Link></li>
              <li><a href={`${BASE_PATH}/Happy_Hawks_Sponsorship_Packet.pdf`} target="_blank" rel="noopener noreferrer" className="text-[#E2EDFA] font-medium hover:text-blue-400 transition-colors">Sponsorship Packet (PDF)</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500" />
                <a href="mailto:shca.robotics@scenichillsschool.org" className="hover:text-blue-500 transition-colors">shca.robotics@scenichillsschool.org</a>
              </li>
              <li>San Antonio, TX</li>
              <li>Scenic Hills Christian Academy</li>
              <li className="pt-2">
                <a href="https://www.gofundme.com/f/help-shca-happy-hawks-compete-in-florida?attribution_id=sl%3A1f81f589-f0c7-4d9c-9ad1-8fe1b60b1b1f&lang=en_US" target="_blank" rel="noopener noreferrer" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Or donate on GoFundMe</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © <button onClick={handleYearClick} className="hover:text-blue-400 transition-colors cursor-pointer" title="click me"> {new Date().getFullYear()}</button> Happy Hawks FTC #24813. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-slate-500">
            <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
