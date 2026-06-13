import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import logoImg from "@assets/paodospobres_logo_nobg.png";

export default function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      {/* Desktop */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 hidden md:block">
        <nav
          className={cn(
            "flex items-center gap-0.5 px-2 py-1.5 rounded-full border transition-all duration-300",
            scrolled
              ? "bg-white/95 backdrop-blur-xl border-border shadow-lg shadow-black/8"
              : "bg-white/80 backdrop-blur-lg border-white/60 shadow-md shadow-black/5"
          )}
        >
          {/* Logo */}
          <Link href="/">
            <span className="flex items-center gap-2.5 pl-3 pr-4 py-1 cursor-pointer border-r border-border/60 mr-1.5">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-primary/5 ring-1 ring-primary/20 shrink-0">
                <img src={logoImg} alt="Logo Pão dos Pobres" className="w-full h-full object-contain p-0.5" />
              </div>
              <span className="font-serif font-bold text-[13px] text-foreground leading-tight whitespace-nowrap">
                Pão dos<br />Pobres
              </span>
            </span>
          </Link>

          {links.map((link) => {
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <span
                  className={cn(
                    "relative px-3.5 py-2 text-[13px] font-medium transition-colors rounded-full cursor-pointer whitespace-nowrap",
                    isActive
                      ? "text-primary bg-primary/8"
                      : "text-foreground/65 hover:text-foreground hover:bg-black/4"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="pill"
                      className="absolute inset-0 bg-primary/8 rounded-full"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </span>
              </Link>
            );
          })}

          <Link href="/como-ajudar">
            <span className="ml-1.5 inline-flex items-center gap-1.5 rounded-full bg-primary text-white text-[13px] font-semibold px-5 py-2 cursor-pointer hover:bg-primary/90 transition-colors whitespace-nowrap">
              <Heart className="w-3.5 h-3.5" />
              Doe Agora
            </span>
          </Link>
        </nav>
      </div>

      {/* Mobile */}
      <div className="fixed top-0 left-0 right-0 z-50 md:hidden">
        <div className={cn(
          "flex items-center justify-between px-4 py-3 transition-all duration-300",
          menuOpen || scrolled ? "bg-white border-b border-border shadow-sm" : "bg-white/90 backdrop-blur-lg"
        )}>
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <span className="flex items-center gap-2.5 cursor-pointer">
              <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-primary/20">
                <img src={logoImg} alt="Logo" className="w-full h-full object-contain p-0.5" />
              </div>
              <span className="font-serif font-bold text-sm text-foreground">Pão dos Pobres</span>
            </span>
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg text-foreground/70 hover:bg-muted transition-colors"
            data-testid="button-menu-toggle"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="overflow-hidden bg-white border-b border-border"
            >
              <div className="px-4 py-3 space-y-0.5">
                {links.map((link) => {
                  const isActive = location === link.href;
                  return (
                    <Link key={link.href} href={link.href}>
                      <span
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "flex items-center px-4 py-3 rounded-lg text-[15px] font-medium cursor-pointer transition-colors",
                          isActive ? "bg-primary/8 text-primary" : "text-foreground/75 hover:bg-muted"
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
                      className="flex items-center justify-center gap-2 rounded-full bg-primary text-white font-semibold py-3 text-[15px] cursor-pointer"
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
