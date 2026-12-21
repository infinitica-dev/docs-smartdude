import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#010912]">
      {/* Fullscreen Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      {/* Navigation Bar */}
      <header className="relative z-10 w-full px-8 py-6">
        <nav className="flex flex-row items-center justify-between max-w-7xl mx-auto w-full">
          {/* Logo */}
          <Link
            href="/"
            className="text-3xl tracking-tight text-white inline-flex items-baseline"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            <span>SmartDude</span>
            <sup className="text-xs ml-0.5 font-sans">®</sup>
          </Link>

          {/* Navigation Links (hidden on mobile, visible on desktop) */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/docs/prd/overview"
              className="text-sm font-medium text-[#9ca3af] hover:text-white transition-colors"
            >
              Overview
            </Link>
            <Link
              href="/docs/prd/candidate"
              className="text-sm font-medium text-[#9ca3af] hover:text-white transition-colors"
            >
              Candidate
            </Link>
            <Link
              href="/docs/prd/company"
              className="text-sm font-medium text-[#9ca3af] hover:text-white transition-colors"
            >
              Company
            </Link>
            <Link
              href="/docs/prd/super-admin"
              className="text-sm font-medium text-[#9ca3af] hover:text-white transition-colors"
            >
              Super admin
            </Link>
            <Link
              href="/docs/prd/release"
              className="text-sm font-medium text-[#9ca3af] hover:text-white transition-colors"
            >
              Release
            </Link>
          </div>

          {/* CTA Button */}
          <Link
            href="/docs"
            className="liquid-glass rounded-full px-6 py-2.5 text-sm text-white hover:scale-[1.03] transition-transform"
          >
            Explore Docs
          </Link>
        </nav>
      </header>

      {/* Cinematic Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-40 py-[90px] my-auto">
        <h1
          className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal text-white animate-fade-rise"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          AI-native recruiting <em className="not-italic text-[#9ca3af]">for fast-growing startups &amp; GCCs.</em>
        </h1>

        <p className="text-[#9ca3af] text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">
          Candidates join free, talk through their work in an AI-led career call, and choose which
          jobs to pursue. Hiring teams describe the role in an AI-led intake call and receive a
          shortlist of engineers who have shown the skills the role needs and chosen to apply.
        </p>

        <Link
          href="/docs/prd/overview"
          className="liquid-glass rounded-full px-14 py-5 text-base text-white mt-12 hover:scale-[1.03] transition-transform cursor-pointer animate-fade-rise-delay-2"
        >
          Explore how hiring works
        </Link>
      </main>

      {/* Footer subtle brandmark */}
      <footer className="relative z-10 w-full py-6 text-center text-xs text-[#9ca3af]/60 font-mono tracking-wider">
        SmartDude • Product Requirements v1.3 • 21 December 2026
      </footer>
    </div>
  );
}
