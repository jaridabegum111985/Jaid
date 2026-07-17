"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";


export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Services", href: "#services" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Pricing", href: "#pricing" },
    { name: "Reviews", href: "#reviews" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-blueprint-teal/20 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="font-display text-xl font-bold tracking-tight text-ink-navy">
              Web<span className="text-blueprint-teal">Architects</span>
            </Link>
          </div>

          <div className="hidden md:block">
            <nav className="flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate hover:text-blueprint-teal transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#contact"
                className="bg-blueprint-teal text-paper px-4 py-2 rounded text-sm font-medium hover:bg-blueprint-teal/90 transition-colors font-mono"
              >
                GET QUOTE
              </Link>
            </nav>
          </div>

          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate hover:text-blueprint-teal focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden border-t border-blueprint-teal/10 bg-paper"
        >
          <div className="space-y-1 px-4 pb-4 pt-2">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-slate hover:bg-blueprint-teal/5 hover:text-blueprint-teal rounded-md"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 block w-full text-center bg-blueprint-teal text-paper px-4 py-3 rounded text-sm font-medium font-mono"
            >
              GET QUOTE
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
