import { Link } from "wouter";
import { Facebook, Linkedin, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import logoImg from "@assets/paodospobres_logo_nobg.png";

const nav = [
  { href: "/sobre", label: "Nossa História" },
  { href: "/programas", label: "Programas" },
  { href: "/espacos", label: "Espaços" },
  { href: "/como-ajudar", label: "Como Ajudar" },
  { href: "/contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12">

        {/* Top row */}
        <div className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10">

          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-white/10 ring-1 ring-white/20 shrink-0">
                <img src={logoImg} alt="Logo" className="w-full h-full object-contain p-0.5" />
              </div>
              <span className="font-serif font-bold text-base text-white">Fundação Pão dos Pobres</span>
            </div>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs">
              Acolhendo e educando crianças e adolescentes em situação de vulnerabilidade desde 1895.
            </p>
            <div className="flex gap-2">
              <a
                href="https://facebook.com/paodospobres"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center hover:bg-white/15 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/company/fundacao-pao-dos-pobres"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center hover:bg-white/15 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/35 mb-5">Navegação</p>
            <ul className="space-y-3">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <span className="text-sm text-white/55 hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1 group">
                      {l.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/35 mb-5">Contato</p>
            <ul className="space-y-4 text-sm text-white/55">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>Rua da República, 801<br />Cidade Baixa, Porto Alegre/RS</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <span>(51) 3433-6902 / 3433-6900</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <a
                  href="mailto:relacaoinstitucional@paodospobres.org.br"
                  className="hover:text-white transition-colors text-xs break-all"
                >
                  relacaoinstitucional@paodospobres.org.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/25">
          <p>© {new Date().getFullYear()} Fundação O Pão dos Pobres de Santo Antônio</p>
          <p>CNPJ 92.666.015/0001-01</p>
        </div>
      </div>
    </footer>
  );
}
