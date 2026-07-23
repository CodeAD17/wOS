"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HeroSection } from '@/components/ui/hero-section';
import { BrainCircuit, GitMerge, ShieldAlert, FileOutput, LayoutTemplate } from 'lucide-react';
import { motion } from 'framer-motion';

/* ─── DATA ─── */
const faqs = [
  { q: "What makes wOS different from Miro or Figma?", a: "wOS is not a generic whiteboarding tool. The canvas is strictly semantic — nodes represent actual database clusters, microservices, and APIs. Because the system understands the architecture, the AI Copilot can run complex technical risk analyses that a generic drawing tool cannot." },
  { q: "Which AI models does the Copilot use?", a: "We leverage the ultra-fast Groq engine running state-of-the-art models to provide sub-second architectural feedback without hallucination. Enterprise customers can bring their own models." },
  { q: "Is my architecture data kept private?", a: "Absolutely. We do not use your proprietary canvas data to train foundational models. Enterprise tiers also offer localized model hosting (BYOM) for strict compliance environments." },
  { q: "Can I export the proposals?", a: "Yes. wOS generates business-ready proposals in both standard Markdown and deeply formatted PDF, ready to be sent directly to stakeholders." },
];

const featureCards = [
  {
    icon: <BrainCircuit className="size-5 text-white" />,
    title: "Discovery AI",
    description: "Extracts logic from client chats.",
    date: "Phase 1",
    className:
      "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-white/[0.1] before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-[#000]/50 grayscale-[50%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <GitMerge className="size-5 text-white" />,
    title: "Architecture",
    description: "Semantic node-based graphing.",
    date: "Phase 2",
    className:
      "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-white/[0.1] before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-[#000]/50 grayscale-[50%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <ShieldAlert className="size-5 text-white" />,
    title: "Risk Analysis",
    description: "Real-time threat detection.",
    date: "Phase 3",
    className:
      "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
  },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden selection:bg-white/20 selection:text-white font-body">

      {/* ═══════════════════════════════════════════════════════
          COSMIC BACKGROUND
          ═══════════════════════════════════════════════════════ */}
      <div className="fixed inset-0 z-0 pointer-events-none wos-main-surface">
        <div className="wos-universe" />
        <div className="wos-starfield" />
        <div className="wos-meteor wos-meteor-one" />
        <div className="wos-meteor wos-meteor-two" />
        {/* Deepen the overall darkness by reducing blend overlays */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* ═══════════════════════════════════════════════════════
          NAVIGATION — Liquid Glass Pill
          ═══════════════════════════════════════════════════════ */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[1000px] h-14 apple-glass rounded-full flex items-center justify-between px-6 shadow-2xl">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/wos-logo-dark.png" alt="wOS" className="h-6 w-6 filter brightness-200 contrast-200 opacity-90" />
          <span className="text-[15px] font-bold tracking-tight text-white drop-shadow-md">wOS</span>
          <span className="text-[10px] tracking-wider text-white/50 uppercase ml-1 px-2 py-0.5 rounded-full bg-white/10">v1.0</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-[13px] font-medium text-white/70">
          <Link href="#platform" className="hover:text-white transition-colors">Platform</Link>
          <Link href="#services" className="hover:text-white transition-colors">Services</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
        </div>
        <Link href="/" className="apple-btn px-6 min-h-[36px] py-0 text-[13px]">
          Launch
        </Link>
      </nav>

      <div className="relative z-10 pt-16">
        
        {/* ═══════════════════════════════════════════════════════
            HERO
            ═══════════════════════════════════════════════════════ */}
        <section className="relative pt-0 flex flex-col items-center">
          <HeroSection />
        </section>

        {/* ═══════════════════════════════════════════════════════
            TRUST / SOCIAL PROOF LOGO WALL
            ═══════════════════════════════════════════════════════ */}
        <section className="py-12 relative opacity-70">
          <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center">
            <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-tech mb-8">
              Trusted by creators at
            </span>
            <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://cdn.simpleicons.org/vercel/ffffff" alt="Vercel" className="h-5 opacity-40 hover:opacity-100 transition-opacity duration-300" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://cdn.simpleicons.org/stripe/ffffff" alt="Stripe" className="h-5 opacity-40 hover:opacity-100 transition-opacity duration-300" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://cdn.simpleicons.org/github/ffffff" alt="GitHub" className="h-5 opacity-40 hover:opacity-100 transition-opacity duration-300" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://cdn.simpleicons.org/cloudflare/ffffff" alt="Cloudflare" className="h-5 opacity-40 hover:opacity-100 transition-opacity duration-300" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://cdn.simpleicons.org/linear/ffffff" alt="Linear" className="h-5 opacity-40 hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            CINEMATIC EDITORIAL FEATURES
            ═══════════════════════════════════════════════════════ */}
        <section id="services" className="py-40 relative">
          <div className="max-w-[1200px] mx-auto px-6">
            
            <div className="mb-40 flex flex-col items-start max-w-4xl">
              <span className="text-[10px] tracking-[0.2em] text-[#ccc] uppercase font-tech mb-8 border border-white/10 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md">The Platform</span>
              <h2 className="text-[56px] md:text-[80px] font-bold tracking-tighter text-white mb-8 leading-[1.05]">
                Architecture, <br/><span className="text-white/40">generated.</span>
              </h2>
              <p className="text-[20px] md:text-[24px] text-white/60 font-light leading-relaxed max-w-2xl">
                Instantly generate scalable application architectures and documentation with Groq AI. No more rigid templates. Just pure, semantic engineering.
              </p>
            </div>

            {/* Cinematic Feature 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-[600px] rounded-[3rem] apple-glass border border-white/10 mb-40 overflow-hidden flex items-center justify-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              <div className="absolute top-10 left-10 z-20">
                <h3 className="text-[32px] font-bold text-white tracking-tight mb-2">Visual Builder.</h3>
                <p className="text-white/50 text-[15px] max-w-sm">Drag and drop components to design your data models and APIs seamlessly. Absolute control.</p>
              </div>
              <div className="w-[80%] h-[70%] mt-20 apple-glass-heavy border border-white/20 rounded-[2rem] shadow-2xl overflow-hidden relative transform group-hover:scale-[1.02] transition-transform duration-700 ease-out">
                 <div className="absolute inset-0 flex flex-col">
                   <div className="h-10 border-b border-white/10 bg-black/40 flex items-center px-4 gap-2">
                     <div className="w-3 h-3 rounded-full bg-white/20" />
                     <div className="w-3 h-3 rounded-full bg-white/20" />
                     <div className="w-3 h-3 rounded-full bg-white/20" />
                   </div>
                   <div className="flex-1 p-8 flex items-center justify-center relative overflow-hidden">
                     <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:24px_24px]" />
                     <div className="w-40 h-40 border border-white/20 rounded-2xl bg-white/5 flex items-center justify-center relative z-10 rotate-12 backdrop-blur-md shadow-2xl">
                       <LayoutTemplate className="w-12 h-12 text-white/50" />
                     </div>
                     <div className="w-40 h-40 border border-white/10 rounded-2xl bg-black/40 flex items-center justify-center relative z-0 -rotate-12 -ml-20 mt-20">
                        <span className="font-mono text-white/30 text-[10px]">API_GATEWAY</span>
                     </div>
                   </div>
                 </div>
              </div>
            </motion.div>

            {/* Cinematic Feature 2 (Asymmetrical Text Right) */}
            <motion.div 
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col lg:flex-row items-center gap-20 mb-40"
            >
              <div className="lg:w-1/2 w-full">
                <div className="apple-glass rounded-[3rem] shadow-2xl border border-white/10 transform -rotate-2 hover:rotate-0 transition-transform duration-700 h-[500px] flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-black/40 z-0" />
                   <div className="relative z-10 flex flex-col gap-4">
                     <div className="w-64 h-16 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl flex items-center px-4 gap-4 transform -translate-x-10 shadow-2xl">
                       <div className="w-8 h-8 rounded-full bg-white/20" />
                       <div className="h-2 w-20 bg-white/30 rounded-full" />
                     </div>
                     <div className="w-64 h-16 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex items-center px-4 gap-4 transform translate-x-10">
                       <div className="w-8 h-8 rounded-full bg-white/10" />
                       <div className="h-2 w-24 bg-white/20 rounded-full" />
                     </div>
                   </div>
                </div>
              </div>
              <div className="lg:w-1/2 flex flex-col items-start">
                <h3 className="text-[48px] md:text-[64px] font-bold text-white mb-6 tracking-tighter leading-tight">
                  Sync in <br/><span className="text-white/40">real-time.</span>
                </h3>
                <p className="text-[18px] text-white/60 leading-relaxed mb-8 font-light max-w-md">
                  Work with your team simultaneously, just like Figma, but for complex cloud architectures.
                </p>
                <div className="flex -space-x-4">
                  <div className="w-12 h-12 rounded-full bg-black border-2 border-[#1A1A1A] flex items-center justify-center text-[11px] text-white/70 font-medium z-30">JD</div>
                  <div className="w-12 h-12 rounded-full bg-black border-2 border-[#1A1A1A] flex items-center justify-center text-[11px] text-white/70 font-medium z-20">AS</div>
                  <div className="w-12 h-12 rounded-full bg-black border-2 border-[#1A1A1A] flex items-center justify-center text-[11px] text-white/70 font-medium z-10">NK</div>
                </div>
              </div>
            </motion.div>

            {/* Cinematic Feature 3 (Text Left, Image Right) */}
            <motion.div 
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col lg:flex-row-reverse items-center gap-20 mb-20"
            >
              <div className="lg:w-1/2 w-full">
                <div className="apple-glass rounded-[3rem] shadow-2xl border border-white/10 transform rotate-2 hover:rotate-0 transition-transform duration-700 h-[500px] flex items-center justify-center relative overflow-hidden p-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/landing/ui-3.png" alt="Instant Proposals" className="rounded-[2rem] w-full h-full object-cover border border-white/10 filter grayscale brightness-75 contrast-125" />
                </div>
              </div>
              <div className="lg:w-1/2 flex flex-col items-start pr-10">
                <h3 className="text-[48px] md:text-[64px] font-bold text-white mb-6 tracking-tighter leading-tight">
                  Instant <br/><span className="text-white/40">proposals.</span>
                </h3>
                <p className="text-[18px] text-white/60 leading-relaxed mb-8 font-light max-w-md">
                  Generate comprehensive, business-ready proposals directly from the canvas architecture using the Groq AI copilot. Cost estimations and phase breakdowns are written automatically.
                </p>
                <div className="px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-[13px] text-white/70 font-mono flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4" />
                  Enterprise Grade Security
                </div>
              </div>
            </motion.div>
            
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            TESTIMONIALS — Floating Panels
            ═══════════════════════════════════════════════════════ */}
        <section className="py-32 relative mt-20">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-[40px] md:text-[48px] font-bold tracking-tight text-white">
                Engineered for trust.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { n: "Sarah J.", r: "CTO, Omni.Sys", t: "wOS completely changed our scoping phase. What used to take 3 weeks of back-and-forth emails now happens live on the canvas in 48 hours." },
                { n: "David M.", r: "Lead Architect, Strata", t: "The architecture canvas is directly tied to the final proposal — we never underestimate timelines anymore. It enforces truth at every layer." },
                { n: "Elena R.", r: "VP Eng, HexaLabs", t: "I can't imagine going back to generic whiteboarding tools. wOS gives us semantic nodes that the AI actually understands. It's an IDE for architecture." },
              ].map((item, i) => (
                <div key={i} className="apple-card p-8">
                  <div className="flex gap-1 mb-6 text-white/90">
                    <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                    <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                    <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                    <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                    <span className="material-symbols-outlined text-[18px] fill-current">star</span>
                  </div>
                  <p className="text-[16px] text-white/80 leading-relaxed mb-8 font-medium">"{item.t}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[14px] font-bold text-white shadow-inner">
                      {item.n.split(' ')[0][0]}{item.n.split(' ')[1][0]}
                    </div>
                    <div>
                      <div className="text-[16px] font-semibold text-white">{item.n}</div>
                      <div className="text-[13px] text-white/60 font-medium">{item.r}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            PRICING
            ═══════════════════════════════════════════════════════ */}
        <section id="pricing" className="py-32 relative">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-[40px] md:text-[48px] font-bold tracking-tight text-white">
                Simple. Transparent.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Starter */}
              <div className="apple-card p-10 flex flex-col h-full">
                <span className="text-[14px] font-semibold text-white/60 mb-6 block">Starter</span>
                <div className="text-[56px] font-bold tracking-tighter text-white mb-2">$0</div>
                <span className="text-[15px] text-white/60 mb-10 block font-medium">Free forever</span>
                <ul className="space-y-5 mb-10 flex-1">
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white/90"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> 3 Active Projects</li>
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white/90"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> Unlimited Nodes</li>
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white/40"><span className="material-symbols-outlined text-[20px]">cancel</span> AI Copilot</li>
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white/40"><span className="material-symbols-outlined text-[20px]">cancel</span> Proposal Gen</li>
                </ul>
                <Link href="/" className="apple-btn-outline w-full text-[15px]">Start Free</Link>
              </div>

              {/* Professional */}
              <div className="apple-card p-10 flex flex-col h-full relative z-10 transform md:scale-105 border-white/20 bg-white/5">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black text-[12px] font-bold px-4 py-1.5 rounded-full shadow-lg">
                  Popular
                </div>
                <span className="text-[14px] font-semibold text-white mb-6 block">Professional</span>
                <div className="text-[56px] font-bold tracking-tighter text-white mb-2">$49</div>
                <span className="text-[15px] text-white/80 mb-10 block font-medium">per month</span>
                <ul className="space-y-5 mb-10 flex-1">
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> Unlimited Projects</li>
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> Real-time AI Risk Analysis</li>
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> Automated Proposals</li>
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> Deep Integrations</li>
                </ul>
                <Link href="/" className="apple-btn w-full text-[15px]">Upgrade Now</Link>
              </div>

              {/* Enterprise */}
              <div className="apple-card p-10 flex flex-col h-full">
                <span className="text-[14px] font-semibold text-white/60 mb-6 block">Enterprise</span>
                <div className="text-[56px] font-bold tracking-tighter text-white mb-2">Custom</div>
                <span className="text-[15px] text-white/60 mb-10 block font-medium">Tailored to your org</span>
                <ul className="space-y-5 mb-10 flex-1">
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white/90"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> Everything in Pro</li>
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white/90"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> Bring Your Own Model</li>
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white/90"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> SSO &amp; RBAC</li>
                  <li className="flex items-center gap-4 text-[16px] font-medium text-white/90"><span className="material-symbols-outlined text-[20px] text-white">check_circle</span> Dedicated Success Manager</li>
                </ul>
                <Link href="/" className="apple-btn-outline w-full text-[15px]">Contact Sales</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FAQ
            ═══════════════════════════════════════════════════════ */}
        <section className="py-32 relative">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
          <div className="max-w-[800px] mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-tight text-white">
                Common questions.
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="apple-card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="text-[18px] font-semibold text-white/90">{faq.q}</span>
                    <span className="text-white/50 text-[24px] shrink-0 font-light transition-transform duration-300" style={{ transform: openFaq === idx ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
                  </button>
                  <div className={`px-8 overflow-hidden transition-all duration-500 ease-in-out ${openFaq === idx ? 'max-h-64 pb-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-[16px] text-white/70 leading-relaxed font-medium">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FINAL CTA
            ═══════════════════════════════════════════════════════ */}
        <section className="relative py-40 px-6 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 text-center flex flex-col items-center">
            <h2 className="text-[48px] md:text-[72px] font-bold tracking-tighter leading-[1.1] mb-8 text-white">
              Stop managing chaos.
            </h2>
            <p className="text-[20px] text-white/70 max-w-xl mx-auto mb-12 font-medium">
              Join the forward-thinking engineering teams who use wOS to ship reliable systems with absolute clarity.
            </p>
            <Link href="/" className="apple-btn px-12 py-5 text-[16px]">
              Launch wOS for Free
            </Link>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FOOTER
            ═══════════════════════════════════════════════════════ */}
        <footer className="border-t border-white/[0.05] bg-black/50 backdrop-blur-2xl">
          <div className="max-w-[1200px] mx-auto px-6 py-20">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-4 mb-16">
              {/* Brand block */}
              <div className="col-span-2 md:pr-10">
                <div className="flex items-center gap-3 mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/wos-logo-dark.png" alt="wOS" className="h-7 w-7 filter brightness-200 contrast-200 opacity-90" />
                  <span className="font-bold tracking-[0.08em] text-[16px] text-white drop-shadow-md">wOS</span>
                </div>
                <p className="text-[14px] text-[#666] leading-relaxed max-w-sm font-light">
                  The intelligent engineering canvas. Engineered for Complexity. Built for Clarity. Designed for Trust.
                </p>
              </div>

              {/* Product */}
              <div>
                <span className="text-[11px] tracking-[0.2em] text-white uppercase font-bold block mb-6">Product</span>
                <ul className="space-y-4 text-[14px] text-[#888]">
                  <li><Link href="#" className="hover:text-white transition-colors">Canvas</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">AI Copilot</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Proposals</Link></li>
                  <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                </ul>
              </div>

              {/* Resources */}
              <div>
                <span className="text-[11px] tracking-[0.2em] text-white uppercase font-bold block mb-6">Resources</span>
                <ul className="space-y-4 text-[14px] text-[#888]">
                  <li><Link href="#" className="hover:text-white transition-colors">Documentation</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Templates</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Discord</Link></li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <span className="text-[11px] tracking-[0.2em] text-white uppercase font-bold block mb-6">Company</span>
                <ul className="space-y-4 text-[14px] text-[#888]">
                  <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Privacy</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Terms</Link></li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-10 border-t border-white/[0.05] text-[11px] tracking-[0.1em] text-[#666] uppercase">
              <span>© {new Date().getFullYear()} Webovens Systems. All rights reserved.</span>
              <span className="font-tech">Discover · Architect · Engineer · Deliver</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
