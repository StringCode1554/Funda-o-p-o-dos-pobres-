import { motion } from "framer-motion";
import { Heart, BookOpen, Users, Building2 } from "lucide-react";
import aboutImg from "@assets/generated_images/black_and_white_vintage_725d.png";
import heritageImg from "@assets/generated_images/historic_neoclassical_building_facade_6440.png";

const timeline = [
  { year: "1895", title: "O Nascimento", description: "O padre José Marcelino de Souza Bittencourt inicia campanha de arrecadação para acolher viúvas e órfãos da Revolução Federalista. Nasce a Pia União do Pão dos Pobres de Santo Antônio." },
  { year: "1900", title: "A Terra", description: "Aquisição do terreno que sediaria o complexo, preparando o caminho para a construção de um lugar de esperança no coração de Porto Alegre." },
  { year: "1904", title: "A Pedra Fundamental", description: "Lançamento da pedra fundamental com projeto assinado por Affonso Hebert. Um marco histórico que daria início à construção de uma das maiores obras sociais do Rio Grande do Sul." },
  { year: "1910", title: "As Escolas", description: "Inauguração de duas escolas — uma para meninos e outra para meninas. A educação como pilar central da missão desde os primeiros anos." },
  { year: "1936", title: "O Santuário", description: "O Santuário de Santo Antônio passa a integrar a fundação, fortalecendo o vínculo espiritual e comunitário com a cidade." },
  { year: "1991", title: "O Ginásio", description: "Inauguração do ginásio poliesportivo, ampliando as possibilidades de atividades esportivas e de lazer para crianças e adolescentes." },
  { year: "2000", title: "Ginásio Capitão Dunga + CEP", description: "O ginásio recebe o nome de Capitão Dunga após importante doação do atleta. Também inaugura-se o Centro de Educação Profissional (CEP)." },
  { year: "2025", title: "130 Anos de Esperança", description: "A Fundação O Pão dos Pobres de Santo Antônio celebra 130 anos de história, atendendo mais de 1.400 crianças e adolescentes por dia." },
];

const values = [
  { icon: Heart, title: "Acolhimento", description: "Cada criança é recebida com carinho, segurança e cuidado, num ambiente que se torna lar." },
  { icon: BookOpen, title: "Educação", description: "O saber como ferramenta de transformação. Educação integral que vai além da sala de aula." },
  { icon: Users, title: "Solidariedade", description: "Uma comunidade que se une por um propósito maior: o desenvolvimento humano pleno." },
  { icon: Building2, title: "Tradição", description: "Quase 130 anos de história e um compromisso inabalável com as gerações do presente e do futuro." },
];

export default function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative pt-24 md:pt-40 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-5 max-w-5xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 md:space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs md:text-sm font-medium tracking-wide">
              Desde 1895
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight">
              Nossa <span className="text-primary italic">História</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Quase 130 anos cuidando das crianças e adolescentes mais vulneráveis de Porto Alegre. Uma história de fé, solidariedade e transformação.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Historic image */}
      <section className="pb-12 md:pb-20">
        <div className="container mx-auto px-5 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20 relative"
          >
            <img
              src={aboutImg}
              alt="Fotografia histórica da fundação"
              className="w-full h-48 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent flex items-end p-5 md:p-8">
              <p className="text-white/80 text-xs md:text-sm italic">
                A fundação nasceu em 1895 para acolher órfãos da Revolução Federalista — um ato de fé que se tornou uma das maiores obras sociais do Sul do Brasil.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-14 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-5 max-w-4xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-secondary font-semibold tracking-widest uppercase text-xs md:text-sm mb-4">Nossa Missão</p>
            <blockquote className="text-lg md:text-2xl lg:text-3xl font-serif italic leading-relaxed text-white/90">
              "O atendimento de crianças e adolescentes em situação de risco e vulnerabilidade sociais, potencializando o seu desenvolvimento integral, numa perspectiva solidária."
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 md:py-24 bg-background">
        <div className="container mx-auto px-5 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground">Nossos Valores</h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex flex-col items-center text-center p-5 md:p-8 rounded-2xl md:rounded-3xl bg-muted/40 hover:bg-primary/5 transition-colors group"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <value.icon className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h3 className="text-base md:text-xl font-serif font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-14 md:py-24 bg-muted/30">
        <div className="container mx-auto px-5 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16 space-y-3"
          >
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground">Uma Linha do Tempo de Esperança</h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">Cada ano, uma nova página de dedicação, fé e transformação na vida de milhares de crianças.</p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
            <div className="space-y-8 md:space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  className={`relative flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} flex-row pl-14 md:pl-0`}
                >
                  <div className="absolute left-3.5 md:left-1/2 top-3 w-3.5 h-3.5 rounded-full bg-primary border-4 border-background md:-translate-x-1.5 shadow-md" />
                  <div className={`md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="text-primary font-bold text-xl md:text-2xl font-serif">{item.year}</span>
                    <h3 className="text-base md:text-lg font-semibold text-foreground mt-1 mb-1.5">{item.title}</h3>
                    <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">{item.description}</p>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Heritage photo + stats */}
      <section className="py-14 md:py-24 bg-background">
        <div className="container mx-auto px-5 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl md:rounded-3xl overflow-hidden shadow-xl shadow-blue-900/15"
            >
              <img
                src={heritageImg}
                alt="Prédio histórico da fundação"
                className="w-full h-56 md:h-80 object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-5"
            >
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Irmãos Lassalistas</h2>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                A Fundação O Pão dos Pobres é uma instituição filantrópica e educativa dos Irmãos Lassalistas — congregação dedicada à educação dos mais pobres, aliando fé, educação e ação social.
              </p>
              <div className="grid grid-cols-2 gap-3 md:gap-4 mt-4">
                {[
                  { num: "130", label: "Anos de história" },
                  { num: "+1.400", label: "Atendidos por dia" },
                  { num: "5", label: "Programas sociais" },
                  { num: "4", label: "Unidades de acolhimento" },
                ].map((s, i) => (
                  <div key={i} className="p-4 md:p-6 rounded-2xl bg-primary/5 border border-primary/10 text-center">
                    <div className="text-2xl md:text-3xl font-serif font-bold text-primary">{s.num}</div>
                    <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
