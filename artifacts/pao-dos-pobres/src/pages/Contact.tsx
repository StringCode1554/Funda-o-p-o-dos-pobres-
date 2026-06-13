import { MapPin, Phone, Mail, Clock, Facebook, Linkedin, Send } from "lucide-react";
import { useState } from "react";
import heritageImg from "@assets/generated_images/historic_neoclassical_building_facade_6440.png";

const contactInfo = [
  {
    icon: MapPin,
    label: "Endereço",
    value: "Rua da República, 801\nCidade Baixa, Porto Alegre/RS",
    href: "https://maps.google.com/?q=Rua+da+República+801+Porto+Alegre",
    hrefLabel: "Ver no mapa",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "(51) 3433-6902\n(51) 3433-6900",
    href: "tel:+555134336902",
    hrefLabel: "Ligar agora",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "relacaoinstitucional\n@paodospobres.org.br",
    href: "mailto:relacaoinstitucional@paodospobres.org.br",
    hrefLabel: "Enviar e-mail",
  },
  {
    icon: Clock,
    label: "Horário",
    value: "Segunda a Domingo\n8h às 18h",
    href: null,
    hrefLabel: null,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="w-full">

      {/* ── INTRO ─────────────────────────────────────────────────────── */}
      <section className="pt-28 md:pt-40 pb-0 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-end pb-12 md:pb-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-5">Estamos à disposição</p>
            <h1 className="font-serif font-black text-4xl md:text-6xl leading-[1.05] text-foreground">
              Fale<br />
              <span className="italic text-primary">conosco.</span>
            </h1>
          </div>
          <p className="text-foreground/60 leading-relaxed text-base md:text-lg pb-2">
            Tem dúvidas, quer visitar, contribuir ou saber mais sobre nossos programas? Estamos aqui para atender.
          </p>
        </div>
        <div className="relative rounded-2xl overflow-hidden -mx-6 md:mx-0">
          <img
            src={heritageImg}
            alt="Fachada da Fundação Pão dos Pobres"
            className="w-full h-48 md:h-72 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent flex items-end p-6 md:p-10">
            <div className="flex items-center gap-2 text-white/80">
              <MapPin className="w-4 h-4 text-secondary shrink-0" />
              <span className="text-sm">Rua da República, 801 — Cidade Baixa, Porto Alegre/RS</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT INFO ──────────────────────────────────────────────── */}
      <section className="py-12 md:py-20 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border border border-border rounded-2xl overflow-hidden">
          {contactInfo.map((info, i) => (
            <div key={i} className="p-6 md:p-8 space-y-3 bg-white hover:bg-muted/30 transition-colors">
              <info.icon className="w-5 h-5 text-primary" />
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-foreground/40">{info.label}</p>
              <p className="font-medium text-foreground text-xs md:text-sm leading-snug whitespace-pre-line">{info.value}</p>
              {info.href && (
                <a
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="text-primary text-xs font-semibold hover:underline block"
                >
                  {info.hrefLabel}
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── FORM + SOCIAL ──────────────────────────────────────────────── */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 md:gap-16">

          {/* Form */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-4">Mensagem</p>
            <h2 className="font-serif font-black text-2xl md:text-3xl text-foreground mb-8">Envie uma mensagem.</h2>

            {sent ? (
              <div className="border border-border rounded-2xl bg-white p-10 text-center space-y-4">
                <Send className="w-8 h-8 text-primary mx-auto" />
                <h3 className="font-serif font-bold text-xl text-foreground">Mensagem enviada!</h3>
                <p className="text-foreground/55 text-sm">Obrigado pelo contato. Retornaremos em breve.</p>
                <button
                  onClick={() => setSent(false)}
                  className="text-primary font-semibold text-sm hover:underline"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground/60 mb-2 tracking-wide uppercase">Nome</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Seu nome completo"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground/60 mb-2 tracking-wide uppercase">E-mail</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="seu@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition"
                      data-testid="input-email"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground/60 mb-2 tracking-wide uppercase">Assunto</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Do que se trata?"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition"
                    data-testid="input-subject"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground/60 mb-2 tracking-wide uppercase">Mensagem</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Escreva sua mensagem..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition resize-none"
                    data-testid="textarea-message"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-white text-sm font-semibold px-6 py-3.5 hover:bg-primary/90 transition-colors"
                  data-testid="button-submit"
                >
                  <Send className="w-4 h-4" />
                  Enviar mensagem
                </button>
              </form>
            )}
          </div>

          {/* Side */}
          <div className="space-y-5">
            <div className="bg-foreground text-white rounded-2xl p-6 space-y-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/35">Redes sociais</p>
              <p className="text-white/55 text-sm">Acompanhe nossas histórias de transformação.</p>
              <div className="space-y-2">
                <a
                  href="https://www.facebook.com/paodospobres"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/8 hover:bg-white/15 transition-colors"
                  data-testid="link-facebook"
                >
                  <Facebook className="w-4 h-4 text-secondary shrink-0" />
                  <div>
                    <p className="font-medium text-sm text-white">Facebook</p>
                    <p className="text-white/40 text-xs">@paodospobres</p>
                  </div>
                </a>
                <a
                  href="https://br.linkedin.com/company/fundacao-pao-dos-pobres"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/8 hover:bg-white/15 transition-colors"
                  data-testid="link-linkedin"
                >
                  <Linkedin className="w-4 h-4 text-secondary shrink-0" />
                  <div>
                    <p className="font-medium text-sm text-white">LinkedIn</p>
                    <p className="text-white/40 text-xs">fundacao-pao-dos-pobres</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="border border-border rounded-2xl p-6 bg-white space-y-3">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-foreground/35">Institucional</p>
              <p className="text-xs text-foreground/50 leading-relaxed">
                <span className="font-medium text-foreground">CNPJ:</span> 92.666.015/0001-01<br /><br />
                Fundação O Pão dos Pobres de Santo Antônio — Instituição filantrópica e educativa dos Irmãos Lassalistas.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
