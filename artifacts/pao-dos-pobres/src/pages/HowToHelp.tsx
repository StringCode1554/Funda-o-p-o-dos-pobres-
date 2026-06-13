import { motion } from "framer-motion";
import { Heart, DollarSign, Package, HandHeart, Building2, ArrowRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import volunteerImg from "@assets/generated_images/volunteers_organizing_donated_clothes_07c3.png";
import shelterImg from "@assets/generated_images/warm_caring_scene_inside_a22d.png";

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
    description: "Contribua financeiramente e garanta alimentação, educação e cuidados de saúde para mais crianças.",
    anchor: "financeira",
  },
  {
    icon: Package,
    title: "Doação de Itens",
    description: "Doe roupas, brinquedos, livros e materiais de higiene. Cada item faz diferença na vida de uma criança.",
    anchor: "itens",
  },
  {
    icon: HandHeart,
    title: "Voluntariado",
    description: "Doe seu tempo e talento. Temos oportunidades para profissionais de diversas áreas.",
    anchor: "voluntariado",
  },
  {
    icon: Building2,
    title: "Parceria Empresarial",
    description: "Sua empresa pode se tornar parceira da Fundação, contribuindo com recursos, projetos e visibilidade social.",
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
      className="p-1.5 rounded-lg hover:bg-white/20 transition-colors text-white/60 hover:text-white"
      title="Copiar"
      data-testid={`copy-${text.replace(/\s/g, "-")}`}
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

export default function HowToHelp() {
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
              Faça a diferença
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight">
              Como <span className="text-primary italic">Ajudar</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Existem muitas formas de contribuir. Cada gesto, pequeno ou grande, transforma a vida de uma criança.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Hero image */}
      <section className="pb-10 md:pb-16">
        <div className="container mx-auto px-5 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl md:rounded-3xl overflow-hidden shadow-xl shadow-blue-900/15 relative"
          >
            <img
              src={volunteerImg}
              alt="Voluntários organizando doações"
              className="w-full h-44 md:h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent flex items-end p-5 md:p-8">
              <p className="text-white/85 text-xs md:text-sm italic max-w-lg">
                Voluntários e doadores são a força que mantém nossa missão viva. Juntos, fazemos mais.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="py-8 md:py-12 bg-background">
        <div className="container mx-auto px-5 max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {ways.map((way, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group p-6 md:p-8 rounded-2xl md:rounded-3xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-400"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <way.icon className="w-6 h-6 md:w-7 md:h-7" />
                </div>
                <h3 className="text-lg md:text-2xl font-serif font-bold text-foreground mb-2">{way.title}</h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4">{way.description}</p>
                <a href={`#${way.anchor}`} className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:gap-3 transition-all">
                  Saiba mais <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Donation */}
      <section id="financeira" className="py-14 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-5 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-center mb-10">
              <DollarSign className="w-10 h-10 text-secondary mx-auto mb-3" />
              <h2 className="text-2xl md:text-4xl font-serif font-bold text-white">Doação Financeira</h2>
              <p className="mt-3 text-white/70 text-sm md:text-base max-w-xl mx-auto">
                Sua contribuição mantém nossos programas e garante que mais crianças sejam acolhidas e educadas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 md:gap-6">
              <div className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white/10 border border-white/20 space-y-4">
                <h3 className="text-lg md:text-xl font-serif font-semibold text-secondary">Dados Bancários</h3>
                <div className="space-y-3 text-sm">
                  {[
                    { label: "Banco", value: "Banco do Brasil" },
                    { label: "Agência", value: "0010-8" },
                    { label: "Conta Corrente", value: "25846-6" },
                    { label: "CNPJ", value: "92.666.015/0001-01" },
                    { label: "Favorecido", value: "Fundação O Pão dos Pobres de Santo Antônio" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between gap-3 py-2 border-b border-white/10">
                      <span className="text-white/60 font-medium text-xs md:text-sm">{item.label}</span>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-white text-xs md:text-sm text-right">{item.value}</span>
                        <CopyButton text={item.value} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-secondary/20 border border-secondary/30 space-y-4 flex flex-col justify-center">
                <Heart className="w-8 h-8 md:w-10 md:h-10 text-secondary" />
                <h3 className="text-lg md:text-xl font-serif font-semibold text-white">Por que doar?</h3>
                <p className="text-white/75 text-sm leading-relaxed">
                  A fundação é mantida por doações de pessoas físicas e jurídicas, trabalho de voluntários, convênios com os governos municipal e estadual.
                </p>
                <p className="text-white/75 text-sm leading-relaxed">
                  Sua contribuição vai diretamente para alimentação, educação, saúde e atividades das crianças.
                </p>
                <p className="text-secondary font-semibold text-sm">Qualquer valor faz a diferença.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Items Donation */}
      <section id="itens" className="py-14 md:py-20 bg-background">
        <div className="container mx-auto px-5 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-center mb-10">
              <Package className="w-10 h-10 text-primary mx-auto mb-3" />
              <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground">Doação de Itens</h2>
              <p className="mt-3 text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
                Itens em bom estado fazem enorme diferença no conforto das crianças em nossas unidades de acolhimento.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-start">
              <div className="rounded-2xl overflow-hidden shadow-lg shadow-blue-900/10">
                <img src={shelterImg} alt="Crianças recebendo doações" className="w-full h-44 md:h-56 object-cover" />
              </div>
              <div className="space-y-5">
                <div className="p-5 md:p-6 rounded-2xl border border-border/60 bg-card">
                  <h3 className="text-base md:text-lg font-serif font-semibold text-foreground mb-4">Itens Aceitos</h3>
                  <ul className="space-y-2.5">
                    {donationItems.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-foreground/80">
                        <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 md:p-6 rounded-2xl bg-primary/5 border border-primary/15">
                  <h3 className="text-base md:text-lg font-serif font-semibold text-foreground mb-3">Como Entregar</h3>
                  <div className="space-y-2.5 text-sm text-muted-foreground">
                    <p><span className="font-medium text-foreground">Endereço:</span> Rua da República, 801, Cidade Baixa, Porto Alegre/RS</p>
                    <p><span className="font-medium text-foreground">Horário:</span> Segunda a Domingo, 8h às 18h</p>
                    <p>Entregue na portaria ou no setor de donativos.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Volunteering & Corporate */}
      <section id="voluntariado" className="py-14 md:py-20 bg-muted/30">
        <div className="container mx-auto px-5 max-w-5xl space-y-8 md:space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-6 md:p-10 rounded-2xl md:rounded-3xl border border-border/60 bg-background text-center space-y-5"
          >
            <HandHeart className="w-10 h-10 text-primary mx-auto" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Voluntariado</h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
              Tem tempo, habilidades ou expertise para compartilhar? Recebemos voluntários em diversas áreas. Entre em contato para conhecer as oportunidades.
            </p>
            <a
              href="/contato"
              className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-12 md:h-14 px-8 cursor-pointer gap-2 transition-colors shadow-lg shadow-primary/20"
            >
              Quero ser voluntário
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div
            id="parceria"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-6 md:p-10 rounded-2xl md:rounded-3xl bg-foreground text-background text-center space-y-5"
          >
            <Building2 className="w-10 h-10 text-secondary mx-auto" />
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">Parceria Empresarial</h2>
            <p className="text-white/70 text-sm md:text-base max-w-xl mx-auto">
              Sua empresa pode contribuir com recursos, projetos sociais ou parcerias estratégicas. Juntos, ampliamos o impacto na vida de centenas de crianças.
            </p>
            <a
              href="mailto:relacaoinstitucional@paodospobres.org.br"
              className="inline-block text-secondary font-semibold text-sm md:text-base hover:underline break-all"
            >
              relacaoinstitucional@paodospobres.org.br
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
