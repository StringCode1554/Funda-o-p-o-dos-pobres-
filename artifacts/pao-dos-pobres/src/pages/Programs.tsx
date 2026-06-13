import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import shelterImg from "@assets/generated_images/warm_caring_scene_inside_a22d.png";
import sportsImg from "@assets/generated_images/brazilian_youth_playing_basketball_bdbc.png";
import vocationalImg from "@assets/generated_images/young_brazilian_teenager_learning_3052.png";

const programs = [
  {
    img: shelterImg,
    imgAlt: "Crianças em ambiente de acolhimento",
    number: "01",
    title: "Acolhimento Institucional",
    subtitle: "Lar para quem precisa",
    audience: "0 a 18 anos · afastados da família por decisão judicial",
    description: "Quatro unidades de acolhimento, cada uma abrigando até 20 crianças e adolescentes. Mais do que um teto — um lar com cuidado, afeto e segurança, com acompanhamento integral de saúde e frequência escolar garantida.",
    details: ["4 unidades de acolhimento", "Até 20 crianças por unidade", "Acompanhamento psicossocial", "Frequência escolar garantida", "Saúde integral", "Atividades de lazer"],
  },
  {
    img: sportsImg,
    imgAlt: "Jovens em atividades coletivas",
    number: "02",
    title: "SCFV",
    subtitle: "Serviço de Convivência e Fortalecimento de Vínculos",
    audience: "6 a 15 anos · turno inverso ao escolar",
    description: "Desenvolvido em parceria com a Prefeitura de Porto Alegre, o SCFV oferece um ambiente acolhedor no contraturno escolar, com foco na construção da cidadania e no desenvolvimento de projetos de vida.",
    details: ["Parceria com a Prefeitura POA", "Turno inverso ao escolar", "Atividades educacionais", "Construção da cidadania", "Projeto de vida", "Ambiente acolhedor"],
  },
  {
    img: vocationalImg,
    imgAlt: "Jovem aprendendo ofício profissional",
    number: "03",
    title: "Aprendizagem Profissional",
    subtitle: "O primeiro passo para o futuro",
    audience: "16 a 17 anos · 1.600 horas em 2 anos",
    description: "Cursos de 1.600 horas ao longo de dois anos em marcenaria, mecânica automotiva, eletricidade predial e metalurgia. Frequência escolar é requisito — o aprendizado profissional anda junto com a formação acadêmica.",
    details: ["1.600h em 2 anos", "Marcenaria e carpintaria", "Mecânica automotiva", "Eletricidade predial", "Metalurgia", "Frequência escolar obrigatória"],
  },
  {
    img: shelterImg,
    imgAlt: "Estudantes em formação",
    number: "04",
    title: "Educação Integral",
    subtitle: "Formação que vai além da sala de aula",
    audience: "Crianças, adolescentes e jovens",
    description: "O programa de Educação Integral oferece capacitação e profissionalização além do currículo tradicional, preparando jovens para os desafios do mundo com confiança, autonomia e competência.",
    details: ["Capacitação profissional", "Formação socioemocional", "Educação complementar", "Habilidades do século 21", "Acompanhamento pedagógico", "Preparação para o mercado"],
  },
  {
    img: sportsImg,
    imgAlt: "Jovens em programa de reinserção social",
    number: "05",
    title: "POD",
    subtitle: "Programa de Oportunidades e Direitos",
    audience: "Jovens egressos do sistema socioeducativo",
    description: "Previne a violência e reduz a reincidência do ato infracional entre jovens que passaram pelo sistema socioeducativo, oferecendo acompanhamento individualizado e oportunidades reais de reconstrução de vida.",
    details: ["Prevenção da violência", "Redução da reincidência", "Apoio pós-socioeducativo", "Inserção social", "Inserção profissional", "Rede de suporte"],
  },
];

export default function Programs() {
  return (
    <div className="w-full">

      {/* ── INTRO ─────────────────────────────────────────────────────── */}
      <section className="pt-28 md:pt-40 pb-16 md:pb-20 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-5">5 programas sociais</p>
            <h1 className="font-serif font-black text-4xl md:text-6xl leading-[1.05] text-foreground">
              O que<br />fazemos<br />
              <span className="italic text-primary">todo dia.</span>
            </h1>
          </div>
          <p className="text-foreground/60 leading-relaxed text-base md:text-lg pb-2">
            Cada programa é uma porta que se abre para uma vida melhor. Do acolhimento institucional à profissionalização, atuamos em todas as etapas da vida de uma criança ou adolescente em situação de vulnerabilidade.
          </p>
        </div>
      </section>

      {/* ── PROGRAMS ─────────────────────────────────────────────────── */}
      <section className="pb-20 md:pb-32 px-6 md:px-12 max-w-6xl mx-auto space-y-6 md:space-y-8">
        {programs.map((p, i) => (
          <div
            key={i}
            className="group grid md:grid-cols-5 border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-black/5 hover:border-primary/20 transition-all duration-300"
          >
            {/* Image – alternates side on desktop */}
            <div
              className={`md:col-span-2 relative h-48 md:h-auto overflow-hidden ${i % 2 !== 0 ? "md:order-last" : ""}`}
            >
              <img
                src={p.img}
                alt={p.imgAlt}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="font-serif font-black text-5xl md:text-6xl text-white/20 select-none">{p.number}</span>
              </div>
            </div>

            {/* Content */}
            <div className="md:col-span-3 p-6 md:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-primary/50 mb-2">{p.audience}</p>
                <h2 className="font-serif font-black text-xl md:text-2xl text-foreground mb-1">{p.title}</h2>
                <p className="text-sm text-foreground/45 font-medium mb-4">{p.subtitle}</p>
                <p className="text-foreground/65 text-sm md:text-base leading-relaxed">{p.description}</p>
              </div>

              <div>
                <div className="h-px bg-border mb-5" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4">
                  {p.details.map((d, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs text-foreground/60">
                      <div className="w-1 h-1 rounded-full bg-primary/50 shrink-0" />
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <section className="border-t border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-serif font-black text-2xl md:text-3xl text-foreground">Você pode fazer parte dessa história.</h2>
            <p className="text-foreground/55 text-sm mt-2">Cada apoio garante que mais crianças tenham acesso a esses programas.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/como-ajudar">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary text-white text-sm font-semibold px-6 py-3.5 cursor-pointer hover:bg-primary/90 transition-colors">
                Como ajudar <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/contato">
              <span className="inline-flex items-center gap-2 rounded-full border border-border text-foreground text-sm font-medium px-6 py-3.5 cursor-pointer hover:bg-white transition-colors">
                Contato
              </span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
