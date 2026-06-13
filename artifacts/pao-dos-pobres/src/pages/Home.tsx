import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Heart, Users, Home as HomeIcon, GraduationCap, HandHeart, Shield, BookOpen, Briefcase } from "lucide-react";
import heroImg from "@assets/generated_images/documentary_photography_style_brazilian_b4df.png";
import shelterImg from "@assets/generated_images/warm_caring_scene_inside_a22d.png";
import sportsImg from "@assets/generated_images/brazilian_youth_playing_basketball_bdbc.png";
import vocationalImg from "@assets/generated_images/young_brazilian_teenager_learning_3052.png";

const stats = [
  { icon: HomeIcon, num: "130", label: "Anos de história" },
  { icon: Users, num: "+1.400", label: "Atendidos diariamente" },
  { icon: GraduationCap, num: "5", label: "Programas sociais" },
  { icon: Heart, num: "4", label: "Unidades de acolhimento" },
];

const highlights = [
  {
    icon: HomeIcon,
    img: shelterImg,
    title: "Acolhimento Institucional",
    desc: "4 unidades que acolhem crianças e adolescentes afastados de suas famílias por decisão judicial, oferecendo lar, cuidado e esperança.",
    href: "/programas",
  },
  {
    icon: Briefcase,
    img: vocationalImg,
    title: "Aprendizagem Profissional",
    desc: "Jovens de 16 a 17 anos aprendem marcenaria, mecânica, eletricidade e metalurgia — abrindo portas para um futuro digno.",
    href: "/programas",
  },
  {
    icon: Users,
    img: sportsImg,
    title: "Esporte e Convivência",
    desc: "O Ginásio Capitão Dunga e o SCFV constroem cidadania, fortalecem vínculos e potencializam o desenvolvimento integral.",
    href: "/espacos",
  },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-foreground">
          <img
            src={heroImg}
            alt="Crianças estudando em sala de aula"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/30 to-foreground/80" />
        </div>

        <div className="relative z-10 container mx-auto px-5 max-w-5xl text-center pt-24 md:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="space-y-5 md:space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white/90 backdrop-blur-md text-xs md:text-sm font-medium tracking-wide border border-white/20">
              130 Anos de História — Porto Alegre, RS
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.1]">
              Um lugar onde a{" "}
              <span className="text-secondary italic">esperança</span> cresce.
            </h1>

            <p className="text-base md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed px-2">
              Acolhendo e educando mais de 1.400 crianças e adolescentes em situação de vulnerabilidade em Porto Alegre.
            </p>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
              <Link href="/como-ajudar">
                <span className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-12 md:h-14 px-7 md:px-8 cursor-pointer shadow-xl shadow-primary/30 gap-2 transition-colors w-full sm:w-auto">
                  <Heart className="w-4 h-4 md:w-5 md:h-5" />
                  Quero Ajudar
                </span>
              </Link>
              <Link href="/sobre">
                <span className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-medium bg-white/10 text-white hover:bg-white/20 h-12 md:h-14 px-7 md:px-8 cursor-pointer backdrop-blur-md border border-white/25 gap-2 transition-colors w-full sm:w-auto">
                  Conheça nossa história
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-white/60" />
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-14 md:py-24 bg-background relative -mt-8 md:-mt-14 rounded-t-[2rem] md:rounded-t-[3rem] z-20 shadow-2xl shadow-blue-900/10">
        <div className="container mx-auto px-5 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex flex-col items-center text-center space-y-3"
                data-testid={`stat-${i}`}
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <stat.icon className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <div>
                  <h3 className="text-3xl md:text-5xl font-serif font-bold text-primary">{stat.num}</h3>
                  <p className="text-muted-foreground font-medium mt-1 text-xs md:text-sm">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-14 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-5 max-w-4xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Heart className="w-8 h-8 md:w-10 md:h-10 text-secondary mx-auto mb-4 opacity-70" />
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-secondary/80 mb-4">Nossa Missão</p>
            <blockquote className="text-lg md:text-2xl lg:text-3xl font-serif italic leading-relaxed text-white/90">
              "O atendimento de crianças e adolescentes em situação de risco e vulnerabilidade sociais, potencializando o seu desenvolvimento integral, numa perspectiva solidária."
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-14 md:py-24 bg-background">
        <div className="container mx-auto px-5 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16 space-y-3"
          >
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground">O que fazemos</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
              Cada programa é uma porta que se abre para uma vida melhor.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group rounded-2xl md:rounded-3xl overflow-hidden border border-border/60 bg-card hover:shadow-xl hover:shadow-primary/10 transition-all duration-500"
              >
                <div className="relative h-44 md:h-52 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-3 left-4 text-white">
                    <item.icon className="w-5 h-5 opacity-80" />
                  </div>
                </div>
                <div className="p-5 md:p-6 space-y-3">
                  <h3 className="text-base md:text-lg font-serif font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  <Link href={item.href}>
                    <span className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold hover:gap-2.5 transition-all cursor-pointer">
                      Saiba mais <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs CTA strip */}
      <section className="py-12 md:py-20 bg-muted/50">
        <div className="container mx-auto px-5 max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[
              { icon: Shield, label: "POD", sub: "Prevenção e direitos" },
              { icon: BookOpen, label: "Educação Integral", sub: "Formação completa" },
              { icon: Briefcase, label: "Aprendizagem", sub: "Cursos de 1.600h" },
              { icon: HandHeart, label: "SCFV", sub: "Convivência e vínculos" },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="p-4 md:p-6 rounded-2xl bg-background border border-border/60 text-center space-y-2 hover:border-primary/40 transition-colors"
              >
                <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                  <p.icon className="w-4 h-4 md:w-6 md:h-6" />
                </div>
                <p className="font-serif font-semibold text-foreground text-xs md:text-sm">{p.label}</p>
                <p className="text-muted-foreground text-xs leading-tight hidden md:block">{p.sub}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8 md:mt-10">
            <Link href="/programas">
              <span className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-12 md:h-14 px-8 cursor-pointer gap-2 transition-colors shadow-lg shadow-primary/20">
                Conheça todos os programas
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Donate Banner */}
      <section className="py-14 md:py-24 bg-foreground text-background">
        <div className="container mx-auto px-5 max-w-3xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white">
              Faça parte dessa história
            </h2>
            <p className="text-white/70 text-sm md:text-base leading-relaxed mt-4">
              Cada doação, cada voluntário, cada parceria — tudo garante que mais crianças tenham um lugar seguro para crescer e sonhar.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/como-ajudar">
                <span className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-semibold bg-secondary text-white hover:bg-secondary/90 h-12 md:h-14 px-8 cursor-pointer gap-2 transition-colors shadow-lg w-full sm:w-auto">
                  <Heart className="w-4 h-4" />
                  Doe Agora
                </span>
              </Link>
              <Link href="/contato">
                <span className="inline-flex items-center justify-center rounded-full text-sm md:text-base font-medium bg-white/10 text-white hover:bg-white/20 h-12 md:h-14 px-8 cursor-pointer border border-white/20 gap-2 transition-colors w-full sm:w-auto">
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
