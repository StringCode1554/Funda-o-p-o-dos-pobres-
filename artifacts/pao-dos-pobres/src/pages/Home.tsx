import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import heroImg from "@assets/generated_images/documentary_photography_style_brazilian_b4df.png";
import shelterImg from "@assets/generated_images/warm_caring_scene_inside_a22d.png";
import sportsImg from "@assets/generated_images/brazilian_youth_playing_basketball_bdbc.png";
import vocationalImg from "@assets/generated_images/young_brazilian_teenager_learning_3052.png";

const programs = [
  { num: "01", title: "Acolhimento Institucional", detail: "4 unidades — 0 a 18 anos", href: "/programas" },
  { num: "02", title: "Serviço de Convivência (SCFV)", detail: "6 a 15 anos — turno inverso", href: "/programas" },
  { num: "03", title: "Aprendizagem Profissional", detail: "1.600h em 2 anos — 16 a 17 anos", href: "/programas" },
  { num: "04", title: "Educação Integral", detail: "Capacitação e formação profissional", href: "/programas" },
  { num: "05", title: "POD — Oportunidades e Direitos", detail: "Prevenção da reincidência", href: "/programas" },
];

export default function Home() {
  return (
    <div className="w-full">

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[100svh] flex flex-col md:flex-row pt-14 md:pt-0">
        {/* Left – text */}
        <div className="relative z-10 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-20 md:py-0 md:w-[52%] md:min-h-screen bg-white">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/70 mb-6">
              Porto Alegre, RS · Fundada em 1895
            </p>
            <h1 className="font-serif font-black text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.08] text-foreground mb-8">
              130 anos<br />cuidando de quem<br />
              <span className="italic text-primary">mais precisa.</span>
            </h1>
            <p className="text-base md:text-lg text-foreground/60 leading-relaxed font-light max-w-sm mb-10">
              Mais de 1.400 crianças e adolescentes em situação de vulnerabilidade recebem acolhimento, educação e oportunidades todos os dias.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/como-ajudar">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary text-white text-sm font-semibold px-6 py-3.5 cursor-pointer hover:bg-primary/90 transition-colors">
                  Como ajudar
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link href="/sobre">
                <span className="inline-flex items-center gap-2 rounded-full border border-border text-foreground text-sm font-medium px-6 py-3.5 cursor-pointer hover:bg-muted transition-colors">
                  Nossa história
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right – image */}
        <div className="md:absolute md:right-0 md:top-0 md:w-[50%] md:h-full h-64 overflow-hidden">
          <img
            src={heroImg}
            alt="Crianças estudando"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent md:block hidden" />
        </div>
      </section>

      {/* ── NUMBERS BAR ─────────────────────────────────────────────────── */}
      <section className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {[
              { n: "130", label: "Anos de história" },
              { n: "+1.400", label: "Atendidos por dia" },
              { n: "5", label: "Programas sociais" },
              { n: "4", label: "Unidades de acolhimento" },
            ].map((s, i) => (
              <div key={i} className="py-10 md:py-14 px-6 md:px-10 first:pl-0 last:pr-0">
                <div className="font-serif font-black text-4xl md:text-5xl text-white mb-2">{s.n}</div>
                <div className="text-xs md:text-sm text-white/55 font-medium tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO WE ARE ──────────────────────────────────────────────────── */}
      <section className="py-20 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-5">Quem somos</p>
            <h2 className="font-serif font-black text-3xl md:text-4xl leading-tight text-foreground">
              Uma das maiores obras sociais do Rio Grande do Sul.
            </h2>
          </div>
          <div className="space-y-5 pt-1">
            <p className="text-foreground/65 leading-relaxed">
              A Fundação O Pão dos Pobres de Santo Antônio nasceu em 1895 para acolher órfãos e viúvas da Revolução Federalista. Hoje, quase 130 anos depois, continua sendo um lugar de segurança, educação e oportunidade para crianças e adolescentes de zero a 18 anos em Porto Alegre.
            </p>
            <p className="text-foreground/65 leading-relaxed">
              Mantida pelos Irmãos Lassalistas, a fundação combina fé, compromisso educacional e ação social em um modelo único de atendimento integral.
            </p>
            <Link href="/sobre">
              <span className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold mt-2 cursor-pointer hover:gap-3 transition-all">
                Conheça nossa história completa <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURE IMAGE + QUOTE ───────────────────────────────────────── */}
      <section className="bg-foreground overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-0 grid md:grid-cols-2 items-center gap-0">
          <div className="relative h-72 md:h-[500px] -mx-6 md:mx-0 md:-ml-12 order-2 md:order-1 overflow-hidden">
            <img
              src={shelterImg}
              alt="Crianças em ambiente de acolhimento"
              className="w-full h-full object-cover opacity-75"
            />
          </div>
          <div className="order-1 md:order-2 py-0 md:py-16 md:pl-20">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/40 mb-6">Nossa missão</p>
            <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl font-medium leading-snug text-white/90 italic">
              "Potencializar o desenvolvimento integral de crianças e adolescentes em situação de risco, numa perspectiva solidária."
            </blockquote>
            <div className="mt-8 h-px w-16 bg-primary" />
            <p className="mt-4 text-white/45 text-sm">Fundação O Pão dos Pobres de Santo Antônio</p>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS LIST ───────────────────────────────────────────────── */}
      <section className="py-20 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-3">O que fazemos</p>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-foreground">5 programas,<br />uma missão.</h2>
          </div>
          <Link href="/programas">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/55 hover:text-primary transition-colors cursor-pointer group">
              Ver todos os programas
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </Link>
        </div>

        <div className="divide-y divide-border">
          {programs.map((p) => (
            <Link key={p.num} href={p.href}>
              <div
                className="group flex items-center justify-between py-5 md:py-6 cursor-pointer hover:bg-muted/40 -mx-4 px-4 rounded-lg transition-colors"
                data-testid={`program-row-${p.num}`}
              >
                <div className="flex items-center gap-6 md:gap-10 min-w-0">
                  <span className="font-serif font-bold text-primary/30 text-sm shrink-0 w-6">{p.num}</span>
                  <div className="min-w-0">
                    <p className="font-serif font-semibold text-base md:text-lg text-foreground truncate">{p.title}</p>
                    <p className="text-xs text-foreground/45 mt-0.5 font-medium">{p.detail}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-foreground/25 shrink-0 ml-4 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── TWO IMAGES SIDE BY SIDE ─────────────────────────────────────── */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto pb-20 md:pb-32">
        <div className="grid grid-cols-2 gap-3 md:gap-5">
          <div className="relative overflow-hidden rounded-xl md:rounded-2xl aspect-[4/5]">
            <img src={vocationalImg} alt="Jovem aprendendo um ofício" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-foreground/80 to-transparent">
              <p className="text-white font-serif font-semibold text-sm md:text-base leading-tight">Aprendizagem Profissional</p>
              <p className="text-white/60 text-xs mt-0.5">1.600 horas de curso</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl md:rounded-2xl aspect-[4/5]">
            <img src={sportsImg} alt="Jovens no ginásio" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-foreground/80 to-transparent">
              <p className="text-white font-serif font-semibold text-sm md:text-base leading-tight">Ginásio Capitão Dunga</p>
              <p className="text-white/60 text-xs mt-0.5">750 pessoas de capacidade</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <section className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-4">Apoie nossa missão</p>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-foreground leading-tight">
              Cada contribuição muda uma história real.
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-foreground/60 leading-relaxed">
              A fundação é mantida por doações, voluntários, convênios governamentais e parcerias empresariais. Qualquer forma de apoio tem impacto direto na vida das crianças atendidas.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/como-ajudar">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary text-white text-sm font-semibold px-6 py-3.5 cursor-pointer hover:bg-primary/90 transition-colors">
                  Como ajudar
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link href="/contato">
                <span className="inline-flex items-center gap-2 rounded-full border border-border text-foreground text-sm font-medium px-6 py-3.5 cursor-pointer hover:bg-muted transition-colors">
                  Fale conosco
                </span>
              </Link>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-foreground/40 font-medium">Doação via Banco do Brasil · Ag 0010-8 · CC 25846-6</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
