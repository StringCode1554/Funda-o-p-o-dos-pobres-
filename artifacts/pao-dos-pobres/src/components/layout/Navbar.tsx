import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import logoImg from "@assets/paodospobres_logo_nobg.png";

function LogoPdP({ size = 36 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full overflow-hidden bg-foreground flex items-center justify-center shrink-0 ring-2 ring-primary/30"
    >
      <img
        src={logoImg}
        alt="Logo Pão dos Pobres"
        className="w-full h-full object-contain p-0.5"
      />
    </div>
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
                Fundação<br/>Pão dos Pobres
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
                Fundação Pão dos Pobres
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
