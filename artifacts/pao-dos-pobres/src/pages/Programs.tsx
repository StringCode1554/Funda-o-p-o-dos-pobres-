import { motion } from "framer-motion";
import { Home as HomeIcon, Users, Briefcase, BookOpen, Shield, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import shelterImg from "@assets/generated_images/warm_caring_scene_inside_a22d.png";
import sportsImg from "@assets/generated_images/brazilian_youth_playing_basketball_bdbc.png";
import vocationalImg from "@assets/generated_images/young_brazilian_teenager_learning_3052.png";

const programs = [
  {
    icon: HomeIcon,
    img: shelterImg,
    imgAlt: "Crianças em ambiente de acolhimento",
    accent: "bg-blue-50 text-blue-800",
    iconBg: "bg-blue-100",
    number: "01",
    title: "Acolhimento Institucional",
    subtitle: "Lar para quem precisa",
    description: "Quatro unidades de acolhimento institucional, cada uma abrigando até 20 crianças e adolescentes afastados de familiares por decisão judicial. Mais do que um teto — é um lar com cuidado, afeto e segurança.",
    details: [
      "4 unidades de acolhimento",
      "Até 20 crianças por unidade",
      "Atendimento de saúde integral",
      "Frequência escolar garantida",
      "Atividades esportivas e de lazer",
      "Acompanhamento psicossocial",
    ],
    audience: "Crianças e adolescentes afastados da família por decisão judicial",
  },
  {
    icon: Users,
    img: sportsImg,
    imgAlt: "Jovens em atividades coletivas",
    accent: "bg-sky-50 text-sky-800",
    iconBg: "bg-sky-100",
    number: "02",
    title: "SCFV",
    subtitle: "Serviço de Convivência e Fortalecimento de Vínculos",
    description: "Desenvolvido em parceria com a Prefeitura de Porto Alegre, o SCFV oferece um ambiente acolhedor no turno inverso ao escolar, priorizando a cidadania e o desenvolvimento de projetos de vida.",
    details: [
      "Parceria com a Prefeitura de Porto Alegre",
      "Turno inverso ao escolar",
      "Atividades educacionais e sociais",
      "Construção da cidadania",
      "Desenvolvimento de projeto de vida",
      "Ambiente acolhedor e afetivo",
    ],
    audience: "Crianças e adolescentes de 6 a 15 anos",
  },
  {
    icon: Briefcase,
    img: vocationalImg,
    imgAlt: "Jovem aprendendo ofício profissional",
    accent: "bg-indigo-50 text-indigo-800",
    iconBg: "bg-indigo-100",
    number: "03",
    title: "Aprendizagem Profissional",
    subtitle: "O primeiro passo para o futuro",
    description: "Ao completar 16 anos, os jovens têm acesso a cursos de 1.600 horas ao longo de dois anos. Marcenaria, mecânica automotiva, eletricidade predial e metalurgia abrem portas para um futuro digno.",
    details: [
      "1.600 horas de curso em 2 anos",
      "Marcenaria e carpintaria",
      "Mecânica automotiva",
      "Eletricidade predial",
      "Metalurgia",
      "Frequência escolar como requisito",
    ],
    audience: "Adolescentes de 16 a 17 anos",
  },
  {
    icon: BookOpen,
    img: shelterImg,
    imgAlt: "Estudantes em atividade educacional",
    accent: "bg-blue-50 text-blue-900",
    iconBg: "bg-blue-100",
    number: "04",
    title: "Educação Integral",
    subtitle: "Formação que transforma vidas",
    description: "O programa de Educação Integral oferece capacitação e profissionalização além do currículo tradicional, preparando jovens para os desafios do mundo moderno com confiança e competência.",
    details: [
      "Capacitação profissional",
      "Formação socioemocional",
      "Educação complementar",
      "Desenvolvimento de habilidades",
      "Acompanhamento pedagógico",
      "Preparação para o mercado",
    ],
    audience: "Crianças, adolescentes e jovens",
  },
  {
    icon: Shield,
    img: sportsImg,
    imgAlt: "Jovens em programa social de direitos",
    accent: "bg-slate-50 text-slate-800",
    iconBg: "bg-slate-100",
    number: "05",
    title: "POD",
    subtitle: "Programa de Oportunidades e Direitos",
    description: "O POD ajuda a prevenir a violência e reduzir a reincidência do ato infracional entre egressos do sistema socioeducativo, oferecendo oportunidades reais de reconstrução de vida.",
    details: [
      "Prevenção da violência",
      "Redução da reincidência",
      "Apoio pós-sistema socioeducativo",
      "Inserção social e profissional",
      "Acompanhamento individualizado",
      "Rede de suporte e oportunidades",
    ],
    audience: "Jovens egressos do sistema socioeducativo",
  },
];

export default function Programs() {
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
              5 Programas Sociais
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight">
              Nossos <span className="text-primary italic">Programas</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Cada programa é uma porta que se abre para uma vida melhor. Conheça as iniciativas que transformam realidades.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-8 md:py-12 bg-background">
        <div className="container mx-auto px-5 max-w-6xl space-y-6 md:space-y-8">
          {programs.map((program, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.7 }}
              className="rounded-2xl md:rounded-3xl border border-border/60 overflow-hidden bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
            >
              {/* Mobile: stacked; Desktop: side-by-side */}
              <div className="grid md:grid-cols-5">
                {/* Image */}
                <div className="md:col-span-2 relative h-44 md:h-auto overflow-hidden">
                  <img
                    src={program.img}
                    alt={program.imgAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
                  <div className="absolute top-4 left-4">
                    <span className="text-4xl md:text-5xl font-serif font-bold text-white/30">{program.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="md:col-span-3 p-5 md:p-8 space-y-4 md:space-y-5">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0 ${program.iconBg} ${program.accent.split(" ")[1]}`}>
                      <program.icon className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-2xl font-serif font-bold text-foreground leading-tight">{program.title}</h3>
                      <p className="text-xs md:text-sm text-muted-foreground font-medium mt-0.5">{program.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{program.description}</p>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-3">O que oferecemos</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {program.details.map((detail, j) => (
                        <div key={j} className="flex items-center gap-2 text-xs md:text-sm text-foreground/80">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/50">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Público-alvo: </span>
                    <span className="text-xs md:text-sm text-foreground font-medium">{program.audience}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-24 bg-muted/40">
        <div className="container mx-auto px-5 max-w-3xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground">
              Você pode fazer parte dessa história
            </h2>
            <p className="mt-4 text-muted-foreground text-sm md:text-base">
              Cada doação, hora de voluntariado ou parceria contribui para que mais crianças tenham acesso a esses programas transformadores.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/como-ajudar">
                <span className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-12 md:h-14 px-8 cursor-pointer gap-2 transition-colors w-full sm:w-auto shadow-lg shadow-primary/20">
                  Como Ajudar
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link href="/contato">
                <span className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-medium border border-border bg-background hover:bg-muted h-12 md:h-14 px-8 cursor-pointer gap-2 transition-colors w-full sm:w-auto">
                  Fale Conosco
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
