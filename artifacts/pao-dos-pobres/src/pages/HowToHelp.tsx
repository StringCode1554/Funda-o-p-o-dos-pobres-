import { ArrowRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import volunteerImg from "@assets/generated_images/volunteers_organizing_donated_clothes_07c3.png";
import shelterImg from "@assets/generated_images/warm_caring_scene_inside_a22d.png";

const bankData = [
  { label: "Banco", value: "Banco do Brasil" },
  { label: "Agência", value: "0010-8" },
  { label: "Conta Corrente", value: "25846-6" },
  { label: "CNPJ", value: "92.666.015/0001-01" },
  { label: "Favorecido", value: "Fundação O Pão dos Pobres de Santo Antônio" },
];

const donationItems = [
  "Roupas (adultos e crianças)",
  "Brinquedos em bom estado",
  "Livros e material escolar",
  "Roupas de cama e banho",
  "Material de higiene pessoal",
  "Calçados conservados",
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1.5 rounded-md hover:bg-white/20 transition-colors text-white/40 hover:text-white"
      title="Copiar"
      data-testid={`copy-${text.replace(/\s/g, "-")}`}
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

export default function HowToHelp() {
  return (
    <div className="w-full">

      {/* ── INTRO ─────────────────────────────────────────────────────── */}
      <section className="pt-28 md:pt-40 pb-16 md:pb-24 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-5">Faça a diferença</p>
            <h1 className="font-serif font-black text-4xl md:text-6xl leading-[1.05] text-foreground">
              Formas<br />de<br />
              <span className="italic text-primary">ajudar.</span>
            </h1>
          </div>
          <div className="space-y-5">
            <div className="rounded-2xl overflow-hidden">
              <img src={volunteerImg} alt="Voluntários organizando doações" className="w-full h-52 md:h-64 object-cover" />
            </div>
            <p className="text-foreground/60 text-sm md:text-base leading-relaxed">
              Cada gesto conta. Seja com dinheiro, tempo, itens ou uma parceria empresarial — qualquer forma de contribuição chega diretamente às crianças.
            </p>
          </div>
        </div>
      </section>

      {/* ── WAYS OVERVIEW ─────────────────────────────────────────────── */}
      <section className="border-y border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
            {[
              { num: "01", label: "Doação financeira" },
              { num: "02", label: "Doação de itens" },
              { num: "03", label: "Voluntariado" },
              { num: "04", label: "Parceria empresarial" },
            ].map((w) => (
              <a key={w.num} href={`#item-${w.num}`} className="group block py-8 px-6 first:pl-0 last:pr-0 hover:bg-muted/40 transition-colors">
                <div className="font-serif font-black text-2xl text-primary/25 group-hover:text-primary/50 transition-colors mb-2">{w.num}</div>
                <div className="text-sm font-medium text-foreground/65 group-hover:text-foreground transition-colors">{w.label}</div>
                <ArrowRight className="w-4 h-4 text-foreground/20 group-hover:text-primary mt-3 group-hover:translate-x-1 transition-all" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINANCIAL DONATION ────────────────────────────────────────── */}
      <section id="item-01" className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/40 mb-5">01 — Doação financeira</p>
              <h2 className="font-serif font-black text-3xl md:text-4xl text-white mb-6">Dados para transferência</h2>
              <div className="space-y-0 divide-y divide-white/10">
                {bankData.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-3 py-4">
                    <span className="text-white/50 text-sm font-medium shrink-0">{item.label}</span>
                    <div className="flex items-center gap-1 text-right">
                      <span className="font-semibold text-white text-sm">{item.value}</span>
                      <CopyButton text={item.value} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/8 border border-white/15 rounded-2xl p-8 space-y-5">
              <h3 className="font-serif font-bold text-xl text-white">Por que doar?</h3>
              <p className="text-white/65 text-sm leading-relaxed">
                A fundação é mantida por doações de pessoas físicas e jurídicas, trabalho de voluntários, e convênios com os governos municipal e estadual.
              </p>
              <p className="text-white/65 text-sm leading-relaxed">
                Sua contribuição vai diretamente para alimentação, educação, saúde e atividades das crianças atendidas.
              </p>
              <div className="pt-4 border-t border-white/15">
                <p className="text-secondary font-semibold text-sm">Qualquer valor faz a diferença.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ITEMS DONATION ────────────────────────────────────────────── */}
      <section id="item-02" className="py-16 md:py-24 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60 mb-5">02 — Doação de itens</p>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-foreground mb-6">Itens em bom estado fazem diferença.</h2>
            <div className="rounded-2xl overflow-hidden mb-6">
              <img src={shelterImg} alt="Crianças recebendo doações" className="w-full h-52 object-cover" />
            </div>
          </div>
          <div className="space-y-6">
            <div className="border border-border rounded-2xl p-6 md:p-8">
              <h3 className="font-serif font-bold text-base text-foreground mb-5">Aceitamos</h3>
              <ul className="space-y-3">
                {donationItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-foreground/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-muted/50 border border-border rounded-2xl p-6 md:p-8 space-y-3">
              <h3 className="font-serif font-bold text-base text-foreground">Como entregar</h3>
              <div className="space-y-2 text-sm text-foreground/65">
                <p><span className="font-medium text-foreground">Endereço:</span> Rua da República, 801 — Cidade Baixa</p>
                <p><span className="font-medium text-foreground">Horário:</span> Segunda a Domingo, 8h às 18h</p>
                <p>Entregue na portaria ou no setor de donativos.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VOLUNTEER + CORPORATE ─────────────────────────────────────── */}
      <section className="border-t border-border bg-muted/30 py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

          <div id="item-03" className="border border-border bg-white rounded-2xl p-8 md:p-10 space-y-5">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-primary/60">03 — Voluntariado</p>
            <h2 className="font-serif font-black text-2xl md:text-3xl text-foreground">Doe seu tempo e talento.</h2>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Tem habilidades, experiência ou simplesmente disposição para ajudar? Recebemos voluntários em diversas áreas — ensino, saúde, esporte, artes, tecnologia e mais.
            </p>
            <a href="/contato" className="inline-flex items-center gap-2 rounded-full bg-primary text-white text-sm font-semibold px-5 py-3 cursor-pointer hover:bg-primary/90 transition-colors">
              Quero ser voluntário <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div id="item-04" className="bg-foreground text-white rounded-2xl p-8 md:p-10 space-y-5">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/30">04 — Parceria empresarial</p>
            <h2 className="font-serif font-black text-2xl md:text-3xl text-white">Sua empresa pode fazer parte.</h2>
            <p className="text-white/60 text-sm leading-relaxed">
              Contribua com recursos, projetos sociais ou parcerias estratégicas. Juntos, ampliamos o impacto na vida de centenas de crianças e adolescentes.
            </p>
            <a
              href="mailto:relacaoinstitucional@paodospobres.org.br"
              className="inline-flex items-center gap-2 text-secondary font-semibold text-sm hover:underline break-all"
            >
              relacaoinstitucional@paodospobres.org.br
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
