import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Facebook, Linkedin, Send } from "lucide-react";
import { useState } from "react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    lines: ["Rua da República, 801", "Bairro Cidade Baixa", "Porto Alegre — RS"],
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
    lines: ["relacaoinstitucional@paodospobres.org.br"],
    link: "mailto:relacaoinstitucional@paodospobres.org.br",
    linkLabel: "Enviar e-mail",
  },
  {
    icon: Clock,
    title: "Horário de Funcionamento",
    lines: ["Segunda a Domingo", "Das 8h às 18h"],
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
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-foreground/5" />
        <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wide">
              Estamos aqui
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-tight">
              Fale <span className="text-primary italic">Conosco</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Tem dúvidas, quer visitar nossa fundação, contribuir ou simplesmente saber mais? Estamos à disposição.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-8 rounded-3xl border border-border/60 bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-400 flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                  <info.icon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">{info.title}</h3>
                <div className="space-y-1 flex-1">
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-foreground font-medium">{line}</p>
                  ))}
                </div>
                {info.link && (
                  <a
                    href={info.link}
                    target={info.link.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="mt-4 text-primary text-sm font-semibold hover:underline"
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
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="md:col-span-2"
            >
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">Envie uma mensagem</h2>
              {sent ? (
                <div className="p-10 rounded-3xl bg-primary/10 border border-primary/20 text-center space-y-4">
                  <Send className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-xl font-serif font-bold text-foreground">Mensagem enviada!</h3>
                  <p className="text-muted-foreground">Obrigado pelo contato. Retornaremos em breve.</p>
                  <button onClick={() => setSent(false)} className="text-primary font-medium text-sm hover:underline">
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Nome</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Seu nome completo"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">E-mail</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="seu@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                        data-testid="input-email"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Assunto</label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Do que se trata seu contato?"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                      data-testid="input-subject"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Mensagem</label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Escreva sua mensagem..."
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition resize-none"
                      data-testid="textarea-message"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 gap-2 transition-colors w-full sm:w-auto"
                    data-testid="button-submit"
                  >
                    <Send className="w-5 h-5" />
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
              className="space-y-8"
            >
              <div className="p-8 rounded-3xl bg-foreground text-background space-y-6">
                <h3 className="text-xl font-serif font-bold">Redes Sociais</h3>
                <p className="text-background/70 text-sm">
                  Acompanhe nossas atividades e histórias de transformação nas redes sociais.
                </p>
                <div className="space-y-3">
                  <a
                    href="https://www.facebook.com/paodospobres"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-background/10 hover:bg-primary/20 transition-colors"
                    data-testid="link-facebook"
                  >
                    <Facebook className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium text-sm">Facebook</p>
                      <p className="text-background/60 text-xs">@paodospobres</p>
                    </div>
                  </a>
                  <a
                    href="https://br.linkedin.com/company/fundacao-pao-dos-pobres"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-background/10 hover:bg-primary/20 transition-colors"
                    data-testid="link-linkedin"
                  >
                    <Linkedin className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium text-sm">LinkedIn</p>
                      <p className="text-background/60 text-xs">fundacao-pao-dos-pobres</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="p-8 rounded-3xl border border-border/60 bg-card space-y-4">
                <h3 className="text-lg font-serif font-bold text-foreground">CNPJ</h3>
                <p className="text-muted-foreground text-sm">92.666.015/0001-01</p>
                <div className="border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Fundação O Pão dos Pobres de Santo Antônio — Instituição filantrópica e educativa dos Irmãos Lassalistas.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map placeholder / Address banner */}
      <section className="py-0">
        <div className="w-full h-64 bg-muted/50 flex items-center justify-center border-t border-border/40">
          <div className="text-center space-y-2">
            <MapPin className="w-10 h-10 text-primary mx-auto" />
            <p className="font-serif font-semibold text-lg text-foreground">Rua da República, 801 — Cidade Baixa, Porto Alegre/RS</p>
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
      </section>
    </div>
  );
}
