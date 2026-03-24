"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { logoImage } from "../data/siteAssets";

const links = [
  { name: "Accueil", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Événements", path: "/events" },
  { name: "Galerie", path: "/gallery" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
        scrolled ? "bg-brand-cream/90 backdrop-blur-md shadow-sm !border-brand-dark/5 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-300">
             <img src={logoImage} alt="Dune Coffee Shop Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-brand-dark">
            DUNE
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`text-sm font-medium tracking-wide uppercase transition-colors relative group py-2 ${
                pathname === link.path ? "text-brand-orange" : "text-brand-dark/80 hover:text-brand-orange"
              }`}
            >
              {link.name}
              {pathname === link.path && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
          <Link
            href="/reservations"
            className="px-6 py-2.5 bg-brand-dark text-brand-cream text-sm font-medium tracking-wide uppercase rounded hover:bg-brand-orange transition-colors"
          >
            Réserver
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-brand-dark hover:text-brand-orange transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-cream border-b border-brand-dark/10 shadow-lg overflow-hidden"
          >
            <div className="flex flex-col py-6 px-6 gap-6">
              {links.map((link) => (
                <Link
                  key={link.name}
                      href={link.path}
                  className={`text-lg font-serif font-medium tracking-wide transition-colors ${
                        pathname === link.path ? "text-brand-orange" : "text-brand-dark hover:text-brand-orange"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                    href="/reservations"
                className="w-full text-center px-6 py-3 bg-brand-dark text-brand-cream text-sm font-medium tracking-wide uppercase rounded hover:bg-brand-orange transition-colors mt-2"
              >
                Réserver
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
