"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems } from "../lib/data";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 py-2 text-[0.92rem] font-medium tracking-tight text-slate-600">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span>Sign up and get 20% off your first order.</span>
          <Link href="/" className="text-slate-950 font-semibold hover:text-black">
            Sign Up Now
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Open mobile menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 text-slate-900 hover:border-slate-300 md:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <Link href="/" className="text-xl font-black tracking-wide text-slate-950">
            SHOP.CO
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="text-sm font-medium text-slate-700 hover:text-slate-950">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end gap-4">
          <div className="hidden md:flex flex-1 max-w-xl items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500">
            <svg viewBox="0 0 24 24" className="mr-3 h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input type="search" placeholder="Search for products..." className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" />
          </div>
          <Link href="/cart" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 hover:border-slate-300">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6h15l-1.5 9h-12z" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
          </Link>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 hover:border-slate-300">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
        </div>
      </div>
      <div className={`absolute inset-x-0 top-full z-20 bg-white shadow-2xl transition duration-300 md:hidden ${menuOpen ? "block" : "hidden"}`}>
        <div className="border-t border-slate-200 px-6 pb-6 pt-4">
          <div className="space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-medium text-slate-800 hover:bg-slate-100"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 rounded-full border border-slate-200 bg-slate-50 px-4 py-3">
            <input type="search" placeholder="Search products" className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  );
}
