import { Link } from "wouter";
import { Facebook, Linkedin, MapPin, Phone, Mail } from "lucide-react";

function LogoPdP() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="#1A4B8C" stroke="#4A90D9" strokeWidth="1.2"/>
      <path d="M18 7C18 7 10 12.5 10 19.5C10 23.6 13.6 27 18 27C22.4 27 26 23.6 26 19.5C26 12.5 18 7 18 7Z" fill="#4A90D9" opacity="0.6"/>
      <path d="M18 11C18 11 13 15.5 13 20C13 22.8 15.2 25 18 25C20.8 25 23 22.8 23 20C23 15.5 18 11 18 11Z" fill="white" opacity="0.9"/>
      <path d="M18 16C18 16 15.5 18.5 15.5 20.5C15.5 21.9 16.6 23 18 23C19.4 23 20.5 21.9 20.5 20.5C20.5 18.5 18 16 18 16Z" fill="#1A4B8C"/>
      <path d="M14 10L22 10" stroke="#4A90D9" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16 mt-0">
      <div className="container mx-auto px-5 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4 md:space-y-6">
            <div className="flex items-center gap-3">
              <LogoPdP />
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
