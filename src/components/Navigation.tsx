"use client";

import React from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "https://nutricove.co" },
  { label: "Services", href: "#services" },
  { label: "MedKB", href: "#medkb" },
  { label: "How It Works", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#faf6f2]/95 backdrop-blur-lg border-b border-[#e8d3c0]"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="https://nutricove.co" className="flex items-center gap-2 group">
          <span className="text-xl font-bold text-[#2b180a] tracking-tight group-hover:text-[#ad4e00] transition-colors">
            NutriCove
          </span>
          <span className="text-xs font-medium text-[#ad4e00] uppercase tracking-widest">
            Telehealth
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-[#94877c] hover:text-[#2b180a] hover:bg-[#2b180a]/5 rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#ad4e00] hover:bg-[#c45a00] rounded-lg transition-colors"
          >
            Book a Strategy Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-[#2b180a]"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="size-6"
          >
            {mobileOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="M6 6 18 18" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-[#faf6f2]/98 backdrop-blur-xl">
          <div className="flex flex-col p-6 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-base font-medium text-[#3e2407] hover:text-[#2b180a] hover:bg-[#2b180a]/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-[#e8d3c0]">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-5 py-3 text-sm font-semibold text-white bg-[#ad4e00] hover:bg-[#c45a00] rounded-lg transition-colors"
              >
                Book a Strategy Call
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
