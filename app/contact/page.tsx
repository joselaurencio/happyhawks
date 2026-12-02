"use client";

import { Section } from "@/components/Section";
import { AnimatedCard } from "@/components/AnimatedCard";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  // Messages are delivered to the team inbox through FormSubmit (formsubmit.co),
  // since the site is a static GitHub Pages export with no server of its own.
  const TEAM_EMAIL = "shca.robotics@scenichillsschool.org";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honey) return; // bot filled the hidden field
    setStatus("sending");
    setErrorText("");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TEAM_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _replyto: formData.email,
          _subject: `Happy Hawks website: message from ${formData.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") {
        throw new Error(data.message || "The message could not be sent.");
      }
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorText(err instanceof Error ? err.message : "The message could not be sent.");
    }
  };

  return (
    <>
      <div className="pt-32 pb-16 bg-slate-950 border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Get in Touch</h1>
          <p className="text-xl text-slate-400">Whether you want to sponsor us, join the team, or just say hi—we&apos;d love to hear from you!</p>
        </div>
      </div>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white mb-8">Contact Information</h2>
            
            <AnimatedCard delay={0} className="flex gap-4 items-center p-6">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Email Us</div>
                <a href="mailto:shca.robotics@scenichillsschool.org" className="text-white font-medium hover:text-blue-500 transition-colors">
                  shca.robotics@scenichillsschool.org
                </a>
              </div>
            </AnimatedCard>

            <AnimatedCard delay={0.1} className="flex gap-4 items-center p-6">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Our Location</div>
                <div className="text-white font-medium">
                  Scenic Hills Christian Academy<br />
                  San Antonio, TX
                </div>
              </div>
            </AnimatedCard>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-blue-500 hover:bg-blue-400 text-slate-950 font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === "sending" ? "Sending..." : (
                  <>
                    Send Message <Send className="w-5 h-5" />
                  </>
                )}
              </button>

              {status === "sent" && (
                <p role="status" className="rounded-xl border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-sm text-blue-200">
                  Thanks! Your message is on its way to our team inbox. We&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  Sorry, that didn&apos;t go through{errorText ? ` (${errorText})` : ""}. Please email us directly at{" "}
                  <a href={`mailto:${TEAM_EMAIL}`} className="underline font-medium">{TEAM_EMAIL}</a>.
                </p>
              )}
            </form>
          </div>
        </div>
      </Section>
    </>
  );
}
