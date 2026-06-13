import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Facebook, Linkedin, Send } from "lucide-react";
import { useState } from "react";
import heritageImg from "@assets/generated_images/historic_neoclassical_building_facade_6440.png";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    lines: ["Rua da República, 801", "Cidade Baixa, Porto Alegre/RS"],
    link: "https://maps.google.com/?q=Rua+da+República+801+Porto+Alegre",
    linkLabel: "Ver no mapa",
  },
  {
    icon: Phone,
    title: "Telefones",
    lines: ["(51) 3433-6902", "(51) 3433-6900"],
    link: "tel:+555134336902",
    linkLabel: "Ligar agora",
  },
  {
    icon: Mail,
    title: "E-mail",
    lines: ["relacaoinstitucional@", "paodospobres.org.br"],
    link: "mailto:relacaoinstitucional@paodospobres.org.br",
    linkLabel: "Enviar e-mail",
  },
  {
    icon: Clock,
    title: "Horário",
    lines: ["Segunda a Domingo", "8h às 18h"],
    link: null,
    linkLabel: null,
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
      {/* Hero */}
      <section className="relative pt-24 md:pt-40 pb-12 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-5 max-w-5xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 md:space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium tracking-wide">
              Estamos aqui
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight">
              Fale <span className="text-primary italic">Conosco</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Tem dúvidas, quer visitar, contribuir ou saber mais? Estamos à disposição.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Heritage image */}
      <section className="pb-10 md:pb-14">
        <div className="container mx-auto px-5 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl md:rounded-3xl overflow-hidden shadow-xl shadow-blue-900/15 relative"
          >
            <img
              src={heritageImg}
              alt="Fachada histórica da Fundação Pão dos Pobres"
              className="w-full h-44 md:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent flex items-end p-5 md:p-8">
              <div className="flex items-center gap-2 text-white">
                <MapPin className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-xs md:text-sm">Rua da República, 801 — Cidade Baixa, Porto Alegre/RS</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="pb-10 md:pb-14 bg-background">
        <div className="container mx-auto px-5 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-4 md:p-6 rounded-2xl border border-border/60 bg-card hover:shadow-lg hover:shadow-primary/5 transition-all flex flex-col"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3 md:mb-4">
                  <info.icon className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{info.title}</h3>
                <div className="space-y-0.5 flex-1">
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-foreground font-medium text-xs md:text-sm leading-snug">{line}</p>
                  ))}
                </div>
                {info.link && (
                  <a
                    href={info.link}
                    target={info.link.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="mt-3 text-primary text-xs font-semibold hover:underline"
                  >
                    {info.linkLabel}
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Social */}
      <section className="py-10 md:py-16 bg-muted/30">
        <div className="container mx-auto px-5 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="md:col-span-2"
            >
              <h2 className="text-xl md:text-3xl font-serif font-bold text-foreground mb-6 md:mb-8">Envie uma mensagem</h2>
              {sent ? (
                <div className="p-8 md:p-10 rounded-2xl md:rounded-3xl bg-primary/10 border border-primary/20 text-center space-y-4">
                  <Send className="w-10 h-10 text-primary mx-auto" />
                  <h3 className="text-lg md:text-xl font-serif font-bold text-foreground">Mensagem enviada!</h3>
                  <p className="text-muted-foreground text-sm">Obrigado pelo contato. Retornaremos em breve.</p>
                  <button onClick={() => setSent(false)} className="text-primary font-medium text-sm hover:underline">
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5">Nome</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Seu nome completo"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5">E-mail</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="seu@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                        data-testid="input-email"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5">Assunto</label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Do que se trata seu contato?"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                      data-testid="input-subject"
                    />
                  </div>
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5">Mensagem</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Escreva sua mensagem..."
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition resize-none"
                      data-testid="textarea-message"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-12 md:h-14 px-8 gap-2 transition-colors w-full sm:w-auto shadow-lg shadow-primary/20"
                    data-testid="button-submit"
                  >
                    <Send className="w-4 h-4" />
                    Enviar Mensagem
                  </button>
                </form>
              )}
            </motion.div>

            {/* Social + Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-5"
            >
              <div className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-foreground text-background space-y-5">
                <h3 className="text-lg font-serif font-bold text-white">Redes Sociais</h3>
                <p className="text-white/60 text-xs md:text-sm">Acompanhe nossas histórias de transformação.</p>
                <div className="space-y-3">
                  <a
                    href="https://www.facebook.com/paodospobres"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-secondary/20 transition-colors"
                    data-testid="link-facebook"
                  >
                    <Facebook className="w-5 h-5 text-secondary shrink-0" />
                    <div>
                      <p className="font-medium text-sm text-white">Facebook</p>
                      <p className="text-white/50 text-xs">@paodospobres</p>
                    </div>
                  </a>
                  <a
                    href="https://br.linkedin.com/company/fundacao-pao-dos-pobres"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-secondary/20 transition-colors"
                    data-testid="link-linkedin"
                  >
                    <Linkedin className="w-5 h-5 text-secondary shrink-0" />
                    <div>
                      <p className="font-medium text-sm text-white">LinkedIn</p>
                      <p className="text-white/50 text-xs">fundacao-pao-dos-pobres</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="p-5 md:p-6 rounded-2xl border border-border/60 bg-card space-y-3">
                <h3 className="text-base font-serif font-bold text-foreground">Dados Institucionais</h3>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p><span className="font-medium text-foreground">CNPJ:</span> 92.666.015/0001-01</p>
                  <p className="leading-relaxed mt-2">
                    Fundação O Pão dos Pobres de Santo Antônio — Instituição filantrópica e educativa dos Irmãos Lassalistas.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map banner */}
      <div className="w-full py-10 bg-muted/50 border-t border-border/40 flex items-center justify-center">
        <div className="text-center space-y-2 px-5">
          <MapPin className="w-8 h-8 text-primary mx-auto" />
          <p className="font-serif font-semibold text-base md:text-lg text-foreground">Rua da República, 801 — Cidade Baixa, Porto Alegre/RS</p>
          <a
            href="https://maps.google.com/?q=Rua+da+República+801+Porto+Alegre"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary text-sm font-medium hover:underline"
          >
            Abrir no Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
