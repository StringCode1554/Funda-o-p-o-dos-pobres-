import { motion } from "framer-motion";
import { Dumbbell, Mic2, Monitor, Church, GraduationCap, ShoppingBag, MapPin, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import sportsImg from "@assets/generated_images/brazilian_youth_playing_basketball_bdbc.png";
import heritageImg from "@assets/generated_images/historic_neoclassical_building_facade_6440.png";
import vocationalImg from "@assets/generated_images/young_brazilian_teenager_learning_3052.png";
import shelterImg from "@assets/generated_images/warm_caring_scene_inside_a22d.png";

const spaces = [
  {
    icon: Dumbbell,
    img: sportsImg,
    imgAlt: "Ginásio Capitão Dunga",
    badge: "Esporte",
    badgeColor: "bg-blue-100 text-blue-800",
    title: "Ginásio Capitão Dunga",
    description: "Batizado em homenagem ao craque Dunga após importante doação em 2000, o ginásio é palco de competições, treinos e muita alegria para as crianças e adolescentes da fundação.",
    features: ["Duas quadras poliesportivas", "Capacidade para 750 pessoas", "Atividades esportivas diárias", "Equipamentos modernos"],
    highlight: "750",
    highlightSub: "pessoas de capacidade",
  },
  {
    icon: Mic2,
    img: shelterImg,
    imgAlt: "Auditório Principal",
    badge: "Eventos",
    badgeColor: "bg-sky-100 text-sky-800",
    title: "Auditório Principal",
    description: "Espaço para grandes eventos, apresentações culturais, formaturas e encontros comunitários — onde conquistas são celebradas e memórias construídas.",
    features: ["Capacidade para 250 pessoas", "Sistema de som e iluminação", "Palco para apresentações", "Eventos institucionais"],
    highlight: "250",
    highlightSub: "pessoas de capacidade",
  },
  {
    icon: Monitor,
    img: vocationalImg,
    imgAlt: "Espaço Multimídia",
    badge: "Tecnologia",
    badgeColor: "bg-indigo-100 text-indigo-800",
    title: "Espaço Multimídia",
    description: "Equipado com tecnologia de ponta para atividades educativas, apresentações e treinamentos. Conectando o aprendizado à modernidade.",
    features: ["Capacidade para 70 pessoas", "Projeção e audiovisual", "Ambiente climatizado", "Suporte educativo"],
    highlight: "70",
    highlightSub: "pessoas de capacidade",
  },
  {
    icon: Church,
    img: heritageImg,
    imgAlt: "Santuário de Santo Antônio",
    badge: "Espiritualidade",
    badgeColor: "bg-slate-100 text-slate-700",
    title: "Santuário de Santo Antônio",
    description: "Parte da fundação desde 1936, o santuário reúne fiéis de toda a cidade com missas diárias às 11h e é referência espiritual no Cidade Baixa.",
    features: ["Na fundação desde 1936", "Missas diárias às 11h", "Aberto à comunidade", "Patrimônio histórico"],
    highlight: "1936",
    highlightSub: "na fundação",
  },
  {
    icon: GraduationCap,
    img: vocationalImg,
    imgAlt: "Centro de Educação Profissional",
    badge: "Formação",
    badgeColor: "bg-blue-100 text-blue-900",
    title: "Centro de Educação Profissional",
    description: "Inaugurado em 2000 e ampliado em 2002, o CEP é o coração da formação profissional da fundação — onde jovens aprendem ofícios e ganham autonomia.",
    features: ["Inaugurado em 2000", "Ampliado em 2002", "Oficinas equipadas", "Marcenaria, mecânica, eletricidade, metalurgia"],
    highlight: "2000",
    highlightSub: "ano de inauguração",
  },
  {
    icon: ShoppingBag,
    img: shelterImg,
    imgAlt: "Brechó Solidário",
    badge: "Comunidade",
    badgeColor: "bg-teal-100 text-teal-800",
    title: "Brechó Solidário",
    description: "Uma forma especial de apoiar a fundação e conhecer o interior deste histórico prédio. Cada compra ajuda uma criança.",
    features: ["Aberto à visitação", "Roupas, livros e objetos", "Renda revertida à fundação", "Acesso ao prédio histórico"],
    highlight: "Aberto",
    highlightSub: "ao público",
  },
];

export default function Spaces() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative pt-24 md:pt-40 pb-12 md:pb-20 overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary via-transparent to-transparent" />
        </div>
        <div className="container mx-auto px-5 max-w-5xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 md:space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white/90 text-xs md:text-sm font-medium tracking-wide border border-white/20">
              Patrimônio Histórico
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold leading-tight">
              Nossos <span className="text-secondary italic">Espaços</span>
            </h1>
            <p className="text-base md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Um complexo histórico tombado pelo patrimônio cultural de Porto Alegre. Visível das avenidas Praia de Belas e Borges de Medeiros.
            </p>
            <div className="flex items-center justify-center gap-2 text-white/60 text-xs md:text-sm">
              <MapPin className="w-4 h-4 text-secondary" />
              <span>Rua da República, 801 — Cidade Baixa, Porto Alegre/RS</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Heritage image banner */}
      <section className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={heritageImg}
          alt="Prédio histórico da Fundação Pão dos Pobres"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-foreground/60 flex items-center justify-center">
          <p className="text-white/80 text-xs md:text-sm italic text-center px-5 max-w-lg">
            O conjunto arquitetônico da fundação é tombado pelo patrimônio histórico de Porto Alegre desde o início do século XX.
          </p>
        </div>
      </section>

      {/* Spaces Grid */}
      <section className="py-14 md:py-20 bg-background">
        <div className="container mx-auto px-5 max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {spaces.map((space, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.6 }}
                className="group rounded-2xl md:rounded-3xl border border-border/60 bg-card overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <img
                    src={space.img}
                    alt={space.imgAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${space.badgeColor}`}>
                      {space.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4">
                    <div className="text-2xl md:text-3xl font-serif font-bold text-white">{space.highlight}</div>
                    <div className="text-white/70 text-xs">{space.highlightSub}</div>
                  </div>
                </div>

                <div className="p-5 md:p-6 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <space.icon className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <h3 className="text-base md:text-lg font-serif font-bold text-foreground leading-tight">{space.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">{space.description}</p>
                  <ul className="space-y-1.5 pt-2 border-t border-border/50">
                    {space.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-xs md:text-sm text-foreground/80">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-20 bg-muted/40">
        <div className="container mx-auto px-5 max-w-3xl text-center space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Visite nossa fundação</h2>
            <p className="mt-3 text-muted-foreground text-sm md:text-base">
              Conheça o Brechó Solidário ou a pequena capela e descubra o interior deste tesouro histórico de Porto Alegre.
            </p>
            <div className="mt-8">
              <Link href="/contato">
                <span className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-12 md:h-14 px-8 cursor-pointer gap-2 transition-colors shadow-lg shadow-primary/20">
                  Agende uma visita
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
