import { Link } from "wouter";
import { Facebook, Linkedin, MapPin, Phone, Mail } from "lucide-react";
import logoImg from "@assets/paodospobres_logo_nobg.png";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16 mt-0">
      <div className="container mx-auto px-5 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4 md:space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-white/10 ring-2 ring-secondary/30 shrink-0 flex items-center justify-center">
                <img src={logoImg} alt="Logo Pão dos Pobres" className="w-full h-full object-contain p-0.5" />
              </div>
              <h3 className="text-lg md:text-xl font-serif font-bold text-secondary">Fundação O Pão dos Pobres</h3>
            </div>
            <p className="text-background/70 text-xs md:text-sm leading-relaxed max-w-md">
              "O atendimento de crianças e adolescentes em situação de risco e vulnerabilidade sociais, potencializando o seu desenvolvimento integral, numa perspectiva solidária."
            </p>
            <div className="flex space-x-3">
              <a href="https://facebook.com/paodospobres" target="_blank" rel="noopener noreferrer" className="p-2 bg-background/10 rounded-full hover:bg-secondary hover:text-foreground transition-colors">
                <Facebook className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="https://linkedin.com/company/fundacao-pao-dos-pobres" target="_blank" rel="noopener noreferrer" className="p-2 bg-background/10 rounded-full hover:bg-secondary hover:text-foreground transition-colors">
                <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4 md:space-y-6">
            <h4 className="text-base md:text-lg font-serif font-semibold text-secondary">Links Rápidos</h4>
            <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-background/70">
              {[
                { href: "/sobre", label: "Nossa História" },
                { href: "/programas", label: "Programas" },
                { href: "/espacos", label: "Espaços" },
                { href: "/como-ajudar", label: "Como Ajudar" },
                { href: "/contato", label: "Contato" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <span className="hover:text-secondary transition-colors cursor-pointer">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4 md:space-y-6">
            <h4 className="text-base md:text-lg font-serif font-semibold text-secondary">Contato</h4>
            <ul className="space-y-3 text-xs md:text-sm text-background/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>Rua da República, 801<br/>Cidade Baixa, Porto Alegre/RS</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <span>(51) 3433-6902 / 3433-6900</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span className="break-all text-xs">relacaoinstitucional@paodospobres.org.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 md:mt-16 pt-6 md:pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4 text-xs text-background/40">
          <p>© {new Date().getFullYear()} Fundação O Pão dos Pobres de Santo Antônio.</p>
          <p>CNPJ: 92.666.015/0001-01</p>
        </div>
      </div>
    </footer>
  );
}
