import { motion } from "framer-motion";
import { Home as HomeIcon, Users, Briefcase, BookOpen, Shield, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const programs = [
  {
    icon: HomeIcon,
    color: "bg-amber-50 text-amber-700",
    iconBg: "bg-amber-100",
    number: "01",
    title: "Acolhimento Institucional",
    subtitle: "Lar para quem precisa",
    description:
      "Quatro unidades de acolhimento institucional, cada uma abrigando até 20 crianças e adolescentes afastados de familiares ou responsáveis por decisão da Justiça. Mais do que um teto — é um lar.",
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
    color: "bg-orange-50 text-orange-700",
    iconBg: "bg-orange-100",
    number: "02",
    title: "SCFV",
    subtitle: "Serviço de Convivência e Fortalecimento de Vínculos",
    description:
      "Desenvolvido em parceria com a Prefeitura Municipal de Porto Alegre, o SCFV oferece um ambiente acolhedor e afetivo no turno inverso ao escolar, priorizando a construção da cidadania e de projetos de vida.",
    details: [
      "Parceria com a Prefeitura de Porto Alegre",
      "Realizado no turno inverso ao escolar",
      "Atividades educacionais e sociais",
      "Construção da cidadania",
      "Desenvolvimento de projeto de vida",
      "Ambiente acolhedor e afetivo",
    ],
    audience: "Crianças e adolescentes de 6 a 15 anos",
  },
  {
    icon: Briefcase,
    color: "bg-yellow-50 text-yellow-700",
    iconBg: "bg-yellow-100",
    number: "03",
    title: "Aprendizagem Profissional",
    subtitle: "O primeiro passo para o futuro",
    description:
      "Ao completar 16 anos, os jovens têm acesso a cursos profissionalizantes de 1.600 horas ao longo de dois anos. Áreas como marcenaria, mecânica automotiva, eletricidade predial e metalurgia abrem portas para um futuro digno.",
    details: [
      "1.600 horas de curso em 2 anos",
      "Marcenaria e carpintaria",
      "Mecânica automotiva",
      "Eletricidade predial",
      "Metalurgia",
      "Frequência escolar como pré-requisito",
    ],
    audience: "Adolescentes de 16 a 17 anos",
  },
  {
    icon: BookOpen,
    color: "bg-red-50 text-red-700",
    iconBg: "bg-red-100",
    number: "04",
    title: "Educação Integral",
    subtitle: "Formação que transforma vidas",
    description:
      "O programa de Educação Integral oferece capacitação e profissionalização que vão além do currículo tradicional, preparando jovens para enfrentar os desafios do mundo moderno com confiança e competência.",
    details: [
      "Capacitação profissional",
      "Formação socioemocional",
      "Educação complementar",
      "Desenvolvimento de habilidades",
      "Acompanhamento pedagógico",
      "Preparação para o mercado de trabalho",
    ],
    audience: "Crianças, adolescentes e jovens",
  },
  {
    icon: Shield,
    color: "bg-stone-50 text-stone-700",
    iconBg: "bg-stone-100",
    number: "05",
    title: "POD",
    subtitle: "Programa de Oportunidades e Direitos",
    description:
      "O POD tem como objetivo ajudar a prevenir a violência e reduzir a reincidência do ato infracional entre os egressos do sistema socioeducativo, oferecendo oportunidades reais de reconstrução de vida.",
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
              5 Programas Sociais
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-tight">
              Nossos <span className="text-primary italic">Programas</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Cada programa é uma porta que se abre para uma vida melhor. Conheça as iniciativas que transformam realidades e potencializam sonhos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-6 max-w-6xl space-y-8">
          {programs.map((program, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className="group rounded-3xl border border-border/60 overflow-hidden bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
            >
              <div className={`grid md:grid-cols-5 gap-0`}>
                {/* Left accent */}
                <div className={`md:col-span-2 p-10 ${program.color} flex flex-col justify-center space-y-4`}>
                  <div className={`w-16 h-16 rounded-2xl ${program.iconBg} flex items-center justify-center`}>
                    <program.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-5xl font-serif font-bold opacity-20">{program.number}</div>
                    <h3 className="text-2xl font-serif font-bold mt-1">{program.title}</h3>
                    <p className="text-sm font-medium opacity-80 mt-1">{program.subtitle}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-current/20">
                    <p className="text-xs font-semibold uppercase tracking-wider opacity-60">Público-alvo</p>
                    <p className="text-sm mt-1 font-medium">{program.audience}</p>
                  </div>
                </div>

                {/* Right content */}
                <div className="md:col-span-3 p-10 space-y-6">
                  <p className="text-muted-foreground leading-relaxed text-base">{program.description}</p>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/60 mb-4">O que oferecemos</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {program.details.map((detail, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-foreground/80">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6 max-w-3xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Você pode fazer parte dessa história
            </h2>
            <p className="mt-4 text-muted-foreground">
              Cada doação, cada hora de voluntariado, cada parceria empresarial — tudo contribui para que mais crianças tenham acesso a esses programas transformadores.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/como-ajudar">
                <span className="inline-flex items-center justify-center rounded-full text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 cursor-pointer gap-2 transition-colors">
                  Como Ajudar
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
              <Link href="/contato">
                <span className="inline-flex items-center justify-center rounded-full text-base font-medium border border-border bg-background hover:bg-muted h-14 px-8 cursor-pointer gap-2 transition-colors">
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
