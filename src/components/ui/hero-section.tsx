"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const colors = {
  50: "#ffffff",
  100: "#f1f5f9",
  200: "#93c5fd", // light blue accent
  300: "#60a5fa",
  400: "#3b82f6",
  500: "#3b82f6", // glow
  600: "#1d4ed8",
  700: "#1e40af",
  800: "#1e3a8a",
  900: "#0A0A0C", // dark background
};

export function HeroSection() {
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate words
    const words = document.querySelectorAll<HTMLElement>(".word");
    words.forEach((word) => {
      const delay = parseInt(word.getAttribute("data-delay") || "0", 10);
      setTimeout(() => {
        word.style.animation = "word-appear 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards";
      }, delay);
    });

    // Mouse gradient
    const gradient = gradientRef.current;
    function onMouseMove(e: MouseEvent) {
      if (gradient) {
        gradient.style.left = e.clientX - 192 + "px";
        gradient.style.top = e.clientY - 192 + "px";
        gradient.style.opacity = "1";
      }
    }
    function onMouseLeave() {
      if (gradient) gradient.style.opacity = "0";
    }
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    // Click ripple effect
    function onClick(e: MouseEvent) {
      const ripple = document.createElement("div");
      ripple.style.position = "fixed";
      ripple.style.left = e.clientX + "px";
      ripple.style.top = e.clientY + "px";
      ripple.style.width = "4px";
      ripple.style.height = "4px";
      ripple.style.background = "rgba(147, 197, 253, 0.6)"; // colors[200]
      ripple.style.borderRadius = "50%";
      ripple.style.transform = "translate(-50%, -50%)";
      ripple.style.pointerEvents = "none";
      ripple.style.animation = "pulse-glow 1s ease-out forwards";
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 1000);
    }
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="relative min-h-[90vh] w-full overflow-hidden flex flex-col justify-center bg-transparent">
      {/* Background Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col justify-center items-center px-8 md:px-16 pb-20">
        
        {/* Top Tagline */}
        <div className="text-center mb-10 mt-16">
          <h2
            className="text-xs md:text-sm font-mono uppercase tracking-[0.2em] opacity-80"
            style={{ color: colors[200] }}
          >
            <span className="word opacity-0" data-delay="0">Welcome</span>
            <span className="word opacity-0 ml-1" data-delay="200">to</span>
            <span className="word opacity-0 font-bold ml-1 text-white" data-delay="400">wOS</span>
          </h2>
          <div
            className="mt-4 mx-auto w-16 h-px opacity-30"
            style={{
              background: `linear-gradient(to right, transparent, ${colors[200]}, transparent)`,
            }}
          />
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white mb-6 leading-tight"
          >
            <div className="mb-4">
              <span className="word opacity-0" data-delay="600">Design.</span>
              <span className="word opacity-0 ml-3" data-delay="750">Build.</span>
              <span className="word opacity-0 ml-3" data-delay="900">Ship.</span>
            </div>
            <div className="text-3xl md:text-4xl lg:text-5xl font-medium text-white/70 leading-relaxed">
              <span className="word opacity-0" data-delay="1200">The</span>
              <span className="word opacity-0 ml-2" data-delay="1350">operating</span>
              <span className="word opacity-0 ml-2" data-delay="1500">system</span>
              <span className="word opacity-0 ml-2" data-delay="1650">for</span>
              <span className="word opacity-0 ml-2 text-white" data-delay="1800">creators.</span>
            </div>
          </h1>
        </div>

        {/* CTA Buttons */}
        <div 
          className="flex flex-col sm:flex-row items-center gap-4 opacity-0"
          style={{ animation: "word-appear 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards", animationDelay: "2200ms" }}
        >
          <Link
            href="/login"
            className="apple-btn flex items-center justify-center gap-2 group shadow-xl"
          >
            Start Building
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="#features"
            className="apple-btn-outline flex items-center justify-center"
          >
            Explore Features
          </Link>
        </div>

      </div>

      {/* Mouse Gradient Follower */}
      <div
        id="mouse-gradient"
        ref={gradientRef}
        className="fixed pointer-events-none w-96 h-96 rounded-full blur-3xl transition-all duration-500 ease-out opacity-0 z-0 mix-blend-screen"
        style={{
          background: `radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)`,
        }}
      ></div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes word-appear {
          0% {
            opacity: 0;
            transform: translateY(15px) scale(0.95);
            filter: blur(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
        @keyframes pulse-glow {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) scale(20);
            opacity: 0;
          }
        }
        .word {
          display: inline-block;
          will-change: transform, opacity, filter;
        }
      `}} />
    </div>
  );
}
