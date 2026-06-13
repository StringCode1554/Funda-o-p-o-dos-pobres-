import { motion } from "framer-motion";
import { Heart, BookOpen, Users, Building2 } from "lucide-react";

const timeline = [
  {
    year: "1895",
    title: "O Nascimento",
    description: "O padre José Marcelino de Souza Bittencourt inicia uma campanha de arrecadação de fundos para acolher viúvas e órfãos da Revolução Federalista. Nasce a Pia União do Pão dos Pobres de Santo Antônio.",
  },
  {
    year: "1900",
    title: "A Terra",
    description: "Aquisição do terreno que sediaria o complexo, preparando o caminho para a construção de um lugar de esperança e acolhimento no coração de Porto Alegre.",
  },
  {
    year: "1904",
    title: "A Pedra Fundamental",
    description: "Lançamento da pedra fundamental com projeto assinado por Affonso Hebert. Um marco histórico que daria início à construção do que seria uma das maiores obras sociais do Rio Grande do Sul.",
  },
  {
    year: "1910",
    title: "As Escolas",
    description: "Inauguração de duas escolas — uma para meninos e outra para meninas. A educação como pilar central da missão da fundação desde seus primeiros anos.",
  },
  {
    year: "1936",
    title: "O Santuário",
    description: "O Santuário de Santo Antônio passa a integrar a fundação, fortalecendo o vínculo espiritual e comunitário da instituição com a cidade.",
  },
  {
    year: "1991",
    title: "O Ginásio",
    description: "Inauguração do ginásio poliesportivo, ampliando as possibilidades de atividades esportivas e de lazer para as crianças e adolescentes atendidos.",
  },
  {
    year: "2000",
    title: "Ginásio Capitão Dunga",
    description: "O ginásio recebe o nome de Capitão Dunga após importante doação do atleta, que possibilitou investimentos em atividades esportivas. Também inaugura-se o Centro de Educação Profissional (CEP).",
  },
  {
    year: "2025",
    title: "130 Anos de Esperança",
    description: "A Fundação O Pão dos Pobres de Santo Antônio celebra 130 anos de história, atendendo mais de 1.400 crianças e adolescentes por dia, consolidada como uma das maiores instituições sociais do Sul do Brasil.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Acolhimento",
    description: "Cada criança é recebida com carinho, segurança e cuidado, num ambiente que se torna lar.",
  },
  {
    icon: BookOpen,
    title: "Educação",
    description: "O saber como ferramenta de transformação. Educação integral que vai além da sala de aula.",
  },
  {
    icon: Users,
    title: "Solidariedade",
    description: "Uma comunidade que se une por um propósito maior: o desenvolvimento humano pleno.",
  },
  {
    icon: Building2,
    title: "Tradição",
    description: "Quase 130 anos de história e um compromisso inabalável com as gerações do presente e do futuro.",
  },
];

export default function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-foreground/5" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wide">
              Desde 1895
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-tight">
              Nossa <span className="text-primary italic">História</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Quase 130 anos cuidando das crianças e adolescentes mais vulneráveis de Porto Alegre. Uma história de fé, solidariedade e transformação.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Block */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-6 max-w-4xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-6">Nossa Missão</p>
            <blockquote className="text-2xl md:text-3xl font-serif italic leading-relaxed text-background/90">
              "O atendimento de crianças e adolescentes em situação de risco e vulnerabilidade sociais, potencializando o seu desenvolvimento integral, numa perspectiva solidária."
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Nossos Valores</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex flex-col items-center text-center p-8 rounded-3xl bg-muted/40 hover:bg-muted/70 transition-colors group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Uma Linha do Tempo de Esperança</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Cada ano, uma nova página de dedicação, fé e transformação na vida de milhares de crianças.</p>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  className={`relative flex items-start gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} flex-row pl-16 md:pl-0`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 top-3 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-2 shadow-md" />

                  {/* Content */}
                  <div className={`md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="text-primary font-bold text-2xl font-serif">{item.year}</span>
                    <h3 className="text-lg font-semibold text-foreground mt-1 mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>

                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Lasallians */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                Irmãos Lassalistas
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                A Fundação O Pão dos Pobres de Santo Antônio é uma instituição filantrópica e educativa dos Irmãos Lassalistas — uma congregação dedicada à educação de jovens, especialmente os mais pobres.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Sob a égide lassalista, a fundação alia fé, comprometimento educacional e ação social, transformando vidas através de um modelo único de acolhimento integral.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { num: "130", label: "Anos de história" },
                { num: "+1.400", label: "Atendidos por dia" },
                { num: "5", label: "Programas sociais" },
                { num: "4", label: "Unidades de acolhimento" },
              ].map((s, i) => (
                <div key={i} className="p-6 rounded-2xl bg-muted/40 text-center">
                  <div className="text-3xl font-serif font-bold text-primary">{s.num}</div>
                  <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
