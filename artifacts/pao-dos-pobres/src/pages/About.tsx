import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import aboutImg from "@assets/generated_images/black_and_white_vintage_725d.png";
import heritageImg from "@assets/generated_images/historic_neoclassical_building_facade_6440.png";

const timeline = [
  { year: "1895", event: "Padre José Marcelino inicia campanha para acolher órfãos da Revolução Federalista. Nasce a Pia União do Pão dos Pobres de Santo Antônio." },
  { year: "1900", event: "Aquisição do terreno no coração de Porto Alegre para construção do complexo." },
  { year: "1904", event: "Lançamento da pedra fundamental com projeto do arquiteto Affonso Hebert." },
  { year: "1910", event: "Inauguração de duas escolas — uma para meninos e outra para meninas." },
  { year: "1936", event: "O Santuário de Santo Antônio passa a integrar a fundação." },
  { year: "1991", event: "Inauguração do ginásio poliesportivo." },
  { year: "2000", event: "Ginásio recebe o nome Capitão Dunga após doação do atleta. Inauguração do Centro de Educação Profissional (CEP)." },
  { year: "2025", event: "130 anos de história. Mais de 1.400 crianças atendidas diariamente." },
];

const values = [
  { title: "Acolhimento", text: "Cada criança é recebida com segurança e cuidado genuíno." },
  { title: "Educação", text: "O saber como ferramenta de transformação e autonomia." },
  { title: "Solidariedade", text: "Uma comunidade unida pelo desenvolvimento humano pleno." },
  { title: "Tradição", text: "Quase 130 anos de compromisso com as gerações do futuro." },
];

export default function About() {
  return (
    <div className="w-full">

      {/* ── INTRO ─────────────────────────────────────────────────────── */}
      <section className="pt-28 md:pt-40 pb-16 md:pb-24 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-5">Desde 1895</p>
            <h1 className="font-serif font-black text-4xl md:text-6xl leading-[1.05] text-foreground">
              Uma história<br />de<br />
              <span className="italic text-primary">esperança.</span>
            </h1>
          </div>
          <div className="pt-2 space-y-5">
            <p className="text-foreground/65 leading-relaxed text-base md:text-lg">
              A Fundação O Pão dos Pobres de Santo Antônio é uma das mais tradicionais instituições de assistência social do Rio Grande do Sul. Nasceu para cuidar dos mais vulneráveis e, quase 130 anos depois, continua firme nessa missão.
            </p>
            <p className="text-foreground/65 leading-relaxed">
              Dirigida pelos Irmãos Lassalistas, une fé, educação e ação social num modelo de atendimento integral que já transformou a vida de centenas de milhares de crianças.
            </p>
          </div>
        </div>
      </section>

      {/* ── HISTORIC PHOTO ────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto pb-16 md:pb-24">
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src={aboutImg}
            alt="Fotografia histórica da fundação"
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent flex items-end p-6 md:p-10">
            <p className="text-white/75 text-sm italic max-w-lg">
              Nos primeiros anos, a fundação acolheu órfãos e viúvas da Revolução Federalista — um ato de fé que se tornaria uma das maiores obras sociais do Sul do Brasil.
            </p>
          </div>
        </div>
      </section>

      {/* ── MISSION BLOCK ─────────────────────────────────────────────── */}
      <section className="bg-primary">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-20 items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/40 mb-5">Nossa missão</p>
            <blockquote className="font-serif text-2xl md:text-3xl font-medium italic leading-snug text-white/90">
              "O atendimento de crianças e adolescentes em situação de risco e vulnerabilidade sociais, potencializando o seu desenvolvimento integral, numa perspectiva solidária."
            </blockquote>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { n: "130", l: "Anos de história" },
              { n: "+1.400", l: "Atendidos por dia" },
              { n: "5", l: "Programas" },
              { n: "4", l: "Unidades de acolhimento" },
            ].map((s, i) => (
              <div key={i} className="bg-white/8 rounded-xl p-5 border border-white/10">
                <div className="font-serif font-black text-3xl text-white mb-1">{s.n}</div>
                <div className="text-xs text-white/50 font-medium">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-6xl mx-auto">
        <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-10">Valores</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 divide-x-0 md:divide-x divide-border/60">
          {values.map((v, i) => (
            <div key={i} className="md:pl-6 first:pl-0 space-y-2.5">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <h3 className="font-serif font-bold text-base text-foreground">{v.title}</h3>
              <p className="text-sm text-foreground/55 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ──────────────────────────────────────────────────── */}
      <section className="bg-muted/40 py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-3">Linha do tempo</p>
          <h2 className="font-serif font-black text-3xl md:text-4xl text-foreground mb-12">1895 — 2025</h2>
          <div className="space-y-0 divide-y divide-border/50">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="group grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr] gap-6 py-6 hover:bg-white/60 -mx-4 px-4 rounded-lg transition-colors"
              >
                <div className="font-serif font-black text-xl md:text-2xl text-primary/40 group-hover:text-primary transition-colors pt-0.5">
                  {item.year}
                </div>
                <p className="text-sm md:text-base text-foreground/70 leading-relaxed">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HERITAGE PHOTO + LASALLIANS ───────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="rounded-2xl overflow-hidden">
            <img
              src={heritageImg}
              alt="Prédio histórico da Fundação Pão dos Pobres"
              className="w-full h-64 md:h-80 object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60">Patrimônio histórico</p>
            <h2 className="font-serif font-black text-2xl md:text-3xl text-foreground leading-tight">
              Um prédio tombado que guarda gerações de história.
            </h2>
            <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
              O conjunto arquitetônico da fundação é tombado pelo patrimônio histórico de Porto Alegre. Suas fachadas podem ser admiradas das avenidas Praia de Belas e Borges de Medeiros. O Brechó Solidário e a pequena capela estão abertos à visitação.
            </p>
            <Link href="/espacos">
              <span className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold cursor-pointer hover:gap-3 transition-all">
                Conheça nossos espaços <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
