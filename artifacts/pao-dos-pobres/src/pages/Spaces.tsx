import { Link } from "wouter";
import { MapPin, ArrowRight } from "lucide-react";
import sportsImg from "@assets/generated_images/brazilian_youth_playing_basketball_bdbc.png";
import heritageImg from "@assets/generated_images/historic_neoclassical_building_facade_6440.png";
import vocationalImg from "@assets/generated_images/young_brazilian_teenager_learning_3052.png";
import shelterImg from "@assets/generated_images/warm_caring_scene_inside_a22d.png";

const spaces = [
  {
    img: sportsImg,
    imgAlt: "Ginásio Capitão Dunga",
    tag: "Esporte",
    title: "Ginásio Capitão Dunga",
    stat: "750",
    statLabel: "pessoas de capacidade",
    description: "Batizado em homenagem ao craque Dunga após doação em 2000, o ginásio é palco de competições, treinos e atividades esportivas diárias. Duas quadras poliesportivas equipadas para toda a comunidade.",
    details: ["Duas quadras poliesportivas", "Capacidade para 750 pessoas", "Atividades esportivas diárias"],
  },
  {
    img: shelterImg,
    imgAlt: "Auditório Principal",
    tag: "Eventos",
    title: "Auditório Principal",
    stat: "250",
    statLabel: "pessoas de capacidade",
    description: "Espaço para grandes eventos, apresentações culturais, formaturas e encontros comunitários. Equipado com sistema de som e iluminação para celebrar as conquistas das crianças.",
    details: ["Capacidade para 250 pessoas", "Sistema de som e iluminação", "Palco para apresentações"],
  },
  {
    img: vocationalImg,
    imgAlt: "Centro de Educação Profissional",
    tag: "Formação",
    title: "Centro de Educação Profissional",
    stat: "2000",
    statLabel: "ano de inauguração",
    description: "Inaugurado em 2000 e ampliado em 2002, o CEP é o coração da formação profissional — onde jovens aprendem marcenaria, mecânica, eletricidade e metalurgia, ganhando autonomia e perspectiva de futuro.",
    details: ["Oficinas completamente equipadas", "Marcenaria, mecânica, eletricidade, metalurgia", "Ampliado em 2002"],
  },
  {
    img: heritageImg,
    imgAlt: "Santuário de Santo Antônio",
    tag: "Espiritualidade",
    title: "Santuário de Santo Antônio",
    stat: "1936",
    statLabel: "parte da fundação",
    description: "Integrado à fundação desde 1936, o santuário reúne fiéis de toda a cidade com missas diárias às 11h. É uma referência espiritual no coração do bairro Cidade Baixa, aberto à comunidade.",
    details: ["Missas diárias às 11h", "Aberto à comunidade", "Patrimônio histórico"],
  },
  {
    img: vocationalImg,
    imgAlt: "Espaço Multimídia",
    tag: "Tecnologia",
    title: "Espaço Multimídia",
    stat: "70",
    statLabel: "pessoas de capacidade",
    description: "Equipado com tecnologia de ponta para atividades educativas, apresentações e treinamentos. Um espaço climatizado que conecta o aprendizado à modernidade.",
    details: ["Capacidade para 70 pessoas", "Projeção e audiovisual", "Ambiente climatizado"],
  },
  {
    img: shelterImg,
    imgAlt: "Brechó Solidário",
    tag: "Comunidade",
    title: "Brechó Solidário",
    stat: "Aberto",
    statLabel: "ao público",
    description: "Uma forma especial de apoiar a fundação e conhecer o interior deste histórico prédio. Roupas, livros e objetos à venda, com renda revertida integralmente para os programas sociais.",
    details: ["Aberto à visitação", "Roupas, livros e objetos", "Renda revertida à fundação"],
  },
];

export default function Spaces() {
  return (
    <div className="w-full">

      {/* ── INTRO ─────────────────────────────────────────────────────── */}
      <section className="pt-28 md:pt-40 pb-0 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-end pb-12 md:pb-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-5">Patrimônio histórico</p>
            <h1 className="font-serif font-black text-4xl md:text-6xl leading-[1.05] text-foreground">
              Espaços<br />que têm<br />
              <span className="italic text-primary">história.</span>
            </h1>
          </div>
          <div className="pb-2 space-y-4">
            <p className="text-foreground/60 leading-relaxed text-base md:text-lg">
              Um complexo arquitetônico tombado pelo patrimônio histórico de Porto Alegre. Visível das avenidas Praia de Belas e Borges de Medeiros, guarda 130 anos de história e propósito.
            </p>
            <div className="flex items-center gap-2 text-sm text-foreground/45">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>Rua da República, 801 — Cidade Baixa, Porto Alegre/RS</span>
            </div>
          </div>
        </div>

        {/* Full-width heritage image */}
        <div className="relative rounded-2xl overflow-hidden -mx-6 md:mx-0">
          <img
            src={heritageImg}
            alt="Prédio histórico da Fundação Pão dos Pobres"
            className="w-full h-56 md:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent flex items-end p-6 md:p-10">
            <p className="text-white/70 text-sm italic max-w-lg">
              O conjunto arquitetônico é tombado pelo patrimônio histórico de Porto Alegre desde o início do século XX.
            </p>
          </div>
        </div>
      </section>

      {/* ── SPACES ────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {spaces.map((s, i) => (
            <div
              key={i}
              className={`group border border-border rounded-2xl overflow-hidden hover:shadow-md hover:border-primary/25 transition-all duration-300 flex flex-col ${i === 0 ? "md:col-span-2" : ""}`}
            >
              <div className={`relative overflow-hidden ${i === 0 ? "h-52 md:h-72" : "h-44 md:h-52"}`}>
                <img
                  src={s.img}
                  alt={s.imgAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-[11px] font-semibold border border-white/20">
                    {s.tag}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="font-serif font-black text-3xl text-white leading-none">{s.stat}</div>
                  <div className="text-white/60 text-xs mt-0.5">{s.statLabel}</div>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-serif font-bold text-base md:text-lg text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{s.description}</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {s.details.map((d, j) => (
                    <li key={j} className="text-xs text-foreground/50 bg-muted px-3 py-1 rounded-full">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <section className="border-t border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-14 md:py-20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-serif font-black text-2xl md:text-3xl text-foreground">Visite nossa fundação.</h2>
            <p className="text-foreground/55 text-sm mt-2">O Brechó Solidário e a pequena capela estão abertos ao público.</p>
          </div>
          <Link href="/contato">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary text-white text-sm font-semibold px-6 py-3.5 cursor-pointer hover:bg-primary/90 transition-colors shrink-0">
              Agende uma visita <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

    </div>
  );
}
