import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";

function LogoPdP() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Logo Pão dos Pobres">
      <circle cx="18" cy="18" r="17" fill="#1A4B8C" stroke="#4A90D9" strokeWidth="1.2"/>
      <path d="M18 7C18 7 10 12.5 10 19.5C10 23.6 13.6 27 18 27C22.4 27 26 23.6 26 19.5C26 12.5 18 7 18 7Z" fill="#4A90D9" opacity="0.6"/>
      <path d="M18 11C18 11 13 15.5 13 20C13 22.8 15.2 25 18 25C20.8 25 23 22.8 23 20C23 15.5 18 11 18 11Z" fill="white" opacity="0.9"/>
      <path d="M18 16C18 16 15.5 18.5 15.5 20.5C15.5 21.9 16.6 23 18 23C19.4 23 20.5 21.9 20.5 20.5C20.5 18.5 18 16 18 16Z" fill="#1A4B8C"/>
      <path d="M14 10L22 10" stroke="#4A90D9" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export default function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Início" },
    { href: "/sobre", label: "Sobre" },
    { href: "/programas", label: "Programas" },
    { href: "/espacos", label: "Espaços" },
    { href: "/como-ajudar", label: "Como Ajudar" },
    { href: "/contato", label: "Contato" },
  ];

  return (
    <>
      {/* Desktop Navbar — pill centered */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 hidden md:block w-auto max-w-[95vw]">
        <nav className="flex items-center gap-1 px-3 py-2 bg-white/90 backdrop-blur-xl border border-blue-100 rounded-full shadow-lg shadow-blue-900/10 ring-1 ring-blue-200/40">
          {/* Logo */}
          <Link href="/">
            <span className="flex items-center gap-2.5 pl-2 pr-4 cursor-pointer border-r border-blue-100 mr-1">
              <LogoPdP />
              <span className="font-serif font-bold text-sm text-foreground leading-tight whitespace-nowrap">
                Pão dos<br/>Pobres
              </span>
            </span>
          </Link>

          {/* Links */}
          {links.map((link) => {
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <span
                  className={cn(
                    "relative px-3.5 py-2 text-sm font-medium transition-colors hover:text-primary whitespace-nowrap rounded-full cursor-pointer",
                    isActive ? "text-primary" : "text-foreground/75"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-primary/10 rounded-full"
                      initial={false}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </span>
              </Link>
            );
          })}

          {/* CTA */}
          <Link href="/como-ajudar">
            <span className="ml-2 inline-flex items-center justify-center rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-5 cursor-pointer gap-1.5 shadow-md shadow-primary/25 transition-colors whitespace-nowrap">
              <Heart className="w-3.5 h-3.5" />
              Doe Agora
            </span>
          </Link>
        </nav>
      </div>

      {/* Mobile Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50 md:hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-white/95 backdrop-blur-xl border-b border-blue-100 shadow-sm">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <span className="flex items-center gap-2.5 cursor-pointer">
              <LogoPdP />
              <span className="font-serif font-bold text-sm text-foreground leading-tight">
                Pão dos Pobres
              </span>
            </span>
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-xl bg-muted text-foreground"
            data-testid="button-menu-toggle"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-white/98 backdrop-blur-xl border-b border-blue-100 shadow-lg"
            >
              <div className="px-4 py-4 space-y-1">
                {links.map((link) => {
                  const isActive = location === link.href;
                  return (
                    <Link key={link.href} href={link.href}>
                      <span
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "block px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer",
                          isActive
                            ? "bg-primary/10 text-primary font-semibold"
                            : "text-foreground/80 hover:bg-muted hover:text-foreground"
                        )}
                        data-testid={`link-mobile-${link.href.replace("/", "") || "home"}`}
                      >
                        {link.label}
                      </span>
                    </Link>
                  );
                })}
                <div className="pt-2 pb-1">
                  <Link href="/como-ajudar">
                    <span
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold py-3 px-6 cursor-pointer text-base shadow-md"
                      data-testid="button-mobile-donate"
                    >
                      <Heart className="w-4 h-4" />
                      Doe Agora
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
