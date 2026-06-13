import { motion } from "framer-motion";
import { Dumbbell, Mic2, Monitor, Church, GraduationCap, ShoppingBag, MapPin, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const spaces = [
  {
    icon: Dumbbell,
    title: "Ginásio Capitão Dunga",
    badge: "Esporte",
    badgeColor: "bg-amber-100 text-amber-800",
    description:
      "Um espaço dedicado ao desenvolvimento físico e esportivo das crianças e adolescentes. Batizado em homenagem ao craque Dunga, que fez uma importante doação à fundação em 2000, o ginásio é palco de competições, treinos e muita alegria.",
    features: [
      "Duas quadras poliesportivas",
      "Capacidade para 750 pessoas",
      "Equipamentos modernos",
      "Atividades esportivas diárias",
    ],
    highlight: "750 pessoas",
    highlightLabel: "de capacidade",
  },
  {
    icon: Mic2,
    title: "Auditório Principal",
    badge: "Eventos",
    badgeColor: "bg-orange-100 text-orange-800",
    description:
      "Espaço para grandes eventos, apresentações culturais, formaturas e encontros comunitários. Um lugar onde histórias são contadas e celebradas, onde conquistas são aplaudidas e memórias são construídas.",
    features: [
      "Capacidade para 250 pessoas",
      "Sistema de som e iluminação",
      "Palco para apresentações",
      "Disponível para eventos institucionais",
    ],
    highlight: "250 pessoas",
    highlightLabel: "de capacidade",
  },
  {
    icon: Monitor,
    title: "Espaço Multimídia",
    badge: "Tecnologia",
    badgeColor: "bg-yellow-100 text-yellow-800",
    description:
      "Equipado com tecnologia de ponta para apoiar atividades educativas, apresentações e treinamentos. Um espaço que conecta o aprendizado à modernidade, preparando os jovens para o mundo digital.",
    features: [
      "Capacidade para 70 pessoas",
      "Projeção e equipamentos audiovisuais",
      "Ambiente climatizado",
      "Suporte para atividades educativas",
    ],
    highlight: "70 pessoas",
    highlightLabel: "de capacidade",
  },
  {
    icon: Church,
    title: "Santuário de Santo Antônio",
    badge: "Espiritualidade",
    badgeColor: "bg-stone-100 text-stone-800",
    description:
      "Parte integrante da fundação desde 1936, o Santuário de Santo Antônio é um espaço de fé, reflexão e comunidade. Com missas diárias às 11h, reúne fiéis de toda a cidade e é um ponto de referência espiritual no bairro Cidade Baixa.",
    features: [
      "Parte da fundação desde 1936",
      "Missas diárias às 11h",
      "Aberto à comunidade",
      "Patrimônio histórico e espiritual",
    ],
    highlight: "Desde 1936",
    highlightLabel: "na fundação",
  },
  {
    icon: GraduationCap,
    title: "Centro de Educação Profissional (CEP)",
    badge: "Formação",
    badgeColor: "bg-red-100 text-red-800",
    description:
      "Inaugurado em 2000 e ampliado em 2002, o CEP é o coração da formação profissional da fundação. Aqui, jovens aprendem ofícios que abrem portas para o mercado de trabalho, ganhando autonomia e dignidade.",
    features: [
      "Inaugurado em 2000",
      "Ampliado e modernizado em 2002",
      "Oficinas equipadas",
      "Marcenaria, mecânica, eletricidade e metalurgia",
    ],
    highlight: "2000",
    highlightLabel: "ano de inauguração",
  },
  {
    icon: ShoppingBag,
    title: "Brechó Solidário",
    badge: "Comunidade",
    badgeColor: "bg-green-100 text-green-800",
    description:
      "O Brechó Solidário é uma forma especial de apoiar a fundação e, ao mesmo tempo, conhecer o interior deste histórico prédio. Uma vitrine de solidariedade onde cada peça tem uma história e cada compra ajuda uma criança.",
    features: [
      "Aberto à visitação",
      "Roupas, livros e objetos",
      "Renda revertida à fundação",
      "Acesso ao prédio histórico",
    ],
    highlight: "Aberto",
    highlightLabel: "ao público",
  },
];

export default function Spaces() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
        </div>
        <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium tracking-wide">
              Patrimônio Histórico
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight">
              Nossos <span className="text-primary italic">Espaços</span>
            </h1>
            <p className="text-lg md:text-xl text-background/80 max-w-2xl mx-auto leading-relaxed">
              Um complexo histórico tombado pelo patrimônio cultural de Porto Alegre, visível das avenidas Praia de Belas e Borges de Medeiros. Conheça os espaços que fazem da fundação um lugar único.
            </p>
            <div className="flex items-center justify-center gap-2 mt-4 text-background/60 text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Rua da República, 801 — Cidade Baixa, Porto Alegre/RS</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Spaces Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {spaces.map((space, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="group rounded-3xl border border-border/60 bg-card overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
              >
                {/* Top */}
                <div className="p-8 pb-0">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <space.icon className="w-7 h-7" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${space.badgeColor}`}>
                      {space.badge}
                    </span>
                  </div>
                  <div className="mb-4">
                    <div className="text-3xl font-serif font-bold text-primary">{space.highlight}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{space.highlightLabel}</div>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-foreground mb-3">{space.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{space.description}</p>
                </div>

                {/* Features */}
                <div className="p-8 pt-6">
                  <div className="border-t border-border/50 pt-6">
                    <ul className="space-y-2">
                      {space.features.map((f, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-foreground/80">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Banner */}
      <section className="py-20 bg-muted/40">
        <div className="container mx-auto px-6 max-w-4xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Um Prédio com História
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              O conjunto arquitetônico da Fundação O Pão dos Pobres é tombado pelo patrimônio histórico de Porto Alegre. Suas fachadas podem ser admiradas das avenidas Praia de Belas e Borges de Medeiros. Visite nosso brechó solidário ou a pequena capela e conheça este tesouro histórico por dentro.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contato">
                <span className="inline-flex items-center justify-center rounded-full text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 cursor-pointer gap-2 transition-colors">
                  Agende uma visita
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
