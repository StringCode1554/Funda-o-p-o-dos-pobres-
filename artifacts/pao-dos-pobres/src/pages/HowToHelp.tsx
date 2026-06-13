import { motion } from "framer-motion";
import { Heart, DollarSign, Package, HandHeart, Building2, ArrowRight, Copy, Check } from "lucide-react";
import { useState } from "react";

const donationItems = [
  "Roupas (adultos e crianças)",
  "Brinquedos em bom estado",
  "Livros e material escolar",
  "Roupas de cama e banho",
  "Material de higiene pessoal",
  "Calçados conservados",
];

const ways = [
  {
    icon: DollarSign,
    title: "Doação Financeira",
    description: "Contribua financeiramente e garanta que mais crianças tenham acesso a alimentação, educação e cuidados de saúde.",
    color: "from-amber-50 to-amber-100/50",
    iconColor: "text-amber-700",
    iconBg: "bg-amber-100",
    cta: "Ver dados bancários",
    anchor: "financeira",
  },
  {
    icon: Package,
    title: "Doação de Itens",
    description: "Doe roupas, brinquedos, livros e materiais de higiene. Cada item entregue na portaria faz diferença na vida de uma criança.",
    color: "from-orange-50 to-orange-100/50",
    iconColor: "text-orange-700",
    iconBg: "bg-orange-100",
    cta: "Ver itens aceitos",
    anchor: "itens",
  },
  {
    icon: HandHeart,
    title: "Voluntariado",
    description: "Doe seu tempo e talento. Temos oportunidades para profissionais de diversas áreas que queiram contribuir com nossa missão.",
    color: "from-yellow-50 to-yellow-100/50",
    iconColor: "text-yellow-700",
    iconBg: "bg-yellow-100",
    cta: "Quero ser voluntário",
    anchor: "voluntariado",
  },
  {
    icon: Building2,
    title: "Parceria Empresarial",
    description: "Sua empresa pode se tornar parceira da Fundação Pão dos Pobres, contribuindo com recursos, projetos e visibilidade social.",
    color: "from-stone-50 to-stone-100/50",
    iconColor: "text-stone-700",
    iconBg: "bg-stone-100",
    cta: "Falar sobre parceria",
    anchor: "parceria",
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors text-muted-foreground hover:text-foreground"
      title="Copiar"
    >
      {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
    </button>
  );
}

export default function HowToHelp() {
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
              Faça a diferença
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-tight">
              Como <span className="text-primary italic">Ajudar</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Existem muitas formas de contribuir com a Fundação O Pão dos Pobres. Cada gesto, pequeno ou grande, transforma a vida de uma criança.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ways.map((way, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`group p-8 rounded-3xl border border-border/60 bg-gradient-to-br ${way.color} hover:shadow-lg transition-all duration-400`}
              >
                <div className={`w-16 h-16 rounded-2xl ${way.iconBg} ${way.iconColor} flex items-center justify-center mb-6`}>
                  <way.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-3">{way.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{way.description}</p>
                <a href={`#${way.anchor}`} className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
                  {way.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Donation */}
      <section id="financeira" className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div className="text-center">
              <DollarSign className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold">Doação Financeira</h2>
              <p className="mt-4 text-background/70 max-w-xl mx-auto">
                Sua contribuição financeira mantém nossos programas funcionando e garante que mais crianças possam ser acolhidas e educadas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-10">
              {/* Bank Data */}
              <div className="p-8 rounded-3xl bg-background/10 border border-background/20 space-y-5">
                <h3 className="text-xl font-serif font-semibold text-primary">Dados Bancários</h3>
                <div className="space-y-4 text-sm">
                  {[
                    { label: "Banco", value: "Banco do Brasil" },
                    { label: "Agência", value: "0010-8" },
                    { label: "Conta Corrente", value: "25846-6" },
                    { label: "CNPJ", value: "92.666.015/0001-01" },
                    { label: "Favorecido", value: "Fundação O Pão dos Pobres de Santo Antônio" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-4 py-2 border-b border-background/10">
                      <span className="text-background/60 font-medium">{item.label}</span>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-right">{item.value}</span>
                        <CopyButton text={item.value} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="p-8 rounded-3xl bg-primary/20 border border-primary/30 space-y-5">
                <Heart className="w-10 h-10 text-primary" />
                <h3 className="text-xl font-serif font-semibold">Por que doar?</h3>
                <p className="text-background/80 text-sm leading-relaxed">
                  A fundação é mantida por doações de pessoas físicas e jurídicas, trabalho de voluntários, convênios com os governos municipal e estadual e rendas de aluguel de imóveis recebidos por meio de doações e inventários.
                </p>
                <p className="text-background/80 text-sm leading-relaxed">
                  Sua contribuição vai diretamente para alimentação, educação, saúde e atividades para as crianças atendidas.
                </p>
                <p className="text-primary font-medium text-sm">
                  Qualquer valor faz a diferença.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Items Donation */}
      <section id="itens" className="py-20 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div className="text-center">
              <Package className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Doação de Itens</h2>
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                Itens em bom estado de uso fazem enorme diferença no conforto e bem-estar das crianças que vivem em nossas unidades de acolhimento.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div className="p-8 rounded-3xl border border-border/60 bg-muted/30 space-y-5">
                <h3 className="text-xl font-serif font-semibold text-foreground">Itens Aceitos</h3>
                <ul className="space-y-3">
                  {donationItems.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground/80">
                      <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20 space-y-5">
                <h3 className="text-xl font-serif font-semibold text-foreground">Como Entregar</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  As doações podem ser entregues diariamente na portaria da fundação ou diretamente no setor de donativos.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="p-4 rounded-2xl bg-background border border-border/50">
                    <p className="font-semibold text-foreground">Endereço</p>
                    <p className="text-muted-foreground mt-1">Rua da República, 801<br />Bairro Cidade Baixa, Porto Alegre/RS</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-background border border-border/50">
                    <p className="font-semibold text-foreground">Horário de funcionamento</p>
                    <p className="text-muted-foreground mt-1">Segunda a Domingo, das 8h às 18h</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Volunteering & Partners */}
      <section id="voluntariado" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6 max-w-4xl space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center space-y-6"
          >
            <HandHeart className="w-12 h-12 text-primary mx-auto" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Voluntariado</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Tem tempo, habilidades ou expertise para compartilhar? Nossa fundação recebe voluntários em diversas áreas. Entre em contato para conhecer as oportunidades disponíveis.
            </p>
            <a
              href="/contato"
              className="inline-flex items-center justify-center rounded-full text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 cursor-pointer gap-2 transition-colors"
            >
              Quero ser voluntário
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          <motion.div
            id="parceria"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-10 rounded-3xl bg-foreground text-background text-center space-y-6"
          >
            <Building2 className="w-12 h-12 text-primary mx-auto" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold">Parceria Empresarial</h2>
            <p className="text-background/70 max-w-xl mx-auto">
              Sua empresa pode contribuir com recursos financeiros, projetos sociais ou parcerias estratégicas. Juntos, podemos ampliar o impacto na vida de centenas de crianças.
            </p>
            <p className="text-sm text-background/60">
              Para parcerias corporativas, entre em contato pelo e-mail:
            </p>
            <a
              href="mailto:relacaoinstitucional@paodospobres.org.br"
              className="inline-block text-primary font-semibold text-base hover:underline"
            >
              relacaoinstitucional@paodospobres.org.br
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
