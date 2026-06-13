import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Navbar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Início" },
    { href: "/sobre", label: "Sobre" },
    { href: "/programas", label: "Programas" },
    { href: "/espacos", label: "Espaços" },
    { href: "/como-ajudar", label: "Como Ajudar" },
    { href: "/contato", label: "Contato" },
  ];

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl">
      <nav className="flex items-center justify-between p-2 pl-6 bg-background/80 backdrop-blur-lg border border-border/50 rounded-full shadow-lg shadow-black/5 ring-1 ring-black/5">
        <div className="flex items-center space-x-1 overflow-x-auto scrollbar-hide py-1">
          {links.map((link) => {
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <span
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors hover:text-primary whitespace-nowrap rounded-full cursor-pointer",
                    isActive ? "text-primary" : "text-foreground/80"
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
        </div>

        <div className="hidden sm:block ml-4 shrink-0">
          <Link href="/como-ajudar">
            <span className="inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 cursor-pointer shadow-md shadow-primary/20 gap-2">
              <Heart className="w-4 h-4" />
              Doe Agora
            </span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
