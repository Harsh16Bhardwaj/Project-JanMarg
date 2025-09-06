"use client";
import React, { useState } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Features", href: "/v1/features" },
  { name: "How it works", href: "/v1/how-it-works" },
  { name: "Console", href: "/admin/console" },
  { name: "FAQs", href: "/v1/faqs" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-100 shadow-sm">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-green-50/50 via-transparent to-blue-50/30"></div>
      </div>

      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3 relative z-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 select-none group">
          <div className="relative">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-bold text-lg shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
              JM
            </span>
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
          </div>
          <span className="font-bold text-2xl tracking-tight text-slate-800 group-hover:text-emerald-700 transition-colors duration-200">
            JanMarg
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="relative text-sm font-medium text-slate-700 hover:text-emerald-700 px-3 py-2 rounded-lg hover:bg-emerald-50/70 transition-all duration-200 group"
            >
              {item.name}
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-emerald-600 group-hover:w-4/5 group-hover:left-2.5 transition-all duration-300 rounded-full"></span>
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/web">
            <button className="px-5 py-2.5 rounded-xl font-medium text-slate-700 bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700 shadow-sm hover:shadow-md transition-all duration-200">
              Try on Web
            </button>
          </Link>
          <Link href="/download">
            <button className="px-5 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 relative overflow-hidden group">
              <span className="relative z-10">Download App</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 to-teal-800 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 transition-all duration-200"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          <svg
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-menu"
          >
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
      </nav>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-lg">
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/70 px-4 py-3 rounded-lg transition-all duration-200 font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-100">
              <Link href="v1/web/feed">
                <button className="w-full px-4 py-3 rounded-xl font-medium text-slate-700 bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700 transition-all duration-200">
                  Try on Web
                </button>
              </Link>
              <Link href="v1/download">
                <button className="w-full px-4 py-3 rounded-xl font-semibold bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg transition-all duration-200">
                  Download App
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;