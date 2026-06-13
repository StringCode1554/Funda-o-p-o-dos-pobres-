import { Link } from "wouter";
import { Facebook, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 mt-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-2xl font-serif font-bold text-primary">Fundação O Pão dos Pobres</h3>
            <p className="text-background/80 text-sm leading-relaxed max-w-md">
              "O atendimento de crianças e adolescentes em situação de risco e vulnerabilidade sociais, potencializando o seu desenvolvimento integral, numa perspectiva solidária."
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com/paodospobres" target="_blank" rel="noopener noreferrer" className="p-2 bg-background/10 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/company/fundacao-pao-dos-pobres" target="_blank" rel="noopener noreferrer" className="p-2 bg-background/10 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-serif font-semibold">Links Rápidos</h4>
            <ul className="space-y-3 text-sm text-background/80">
              <li><Link href="/sobre"><span className="hover:text-primary transition-colors cursor-pointer">Nossa História</span></Link></li>
              <li><Link href="/programas"><span className="hover:text-primary transition-colors cursor-pointer">Programas</span></Link></li>
              <li><Link href="/espacos"><span className="hover:text-primary transition-colors cursor-pointer">Espaços</span></Link></li>
              <li><Link href="/como-ajudar"><span className="hover:text-primary transition-colors cursor-pointer">Como Ajudar</span></Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-serif font-semibold">Contato</h4>
            <ul className="space-y-4 text-sm text-background/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Rua da República, 801<br/>Cidade Baixa, Porto Alegre/RS</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>(51) 3433-6902 / 3433-6900</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="truncate">relacaoinstitucional@paodospobres.org.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-background/60">
          <p>© {new Date().getFullYear()} Fundação O Pão dos Pobres de Santo Antônio.</p>
          <p>CNPJ: 92.666.015/0001-01</p>
        </div>
      </div>
    </footer>
  );
}
