import React, {useState} from 'react';
import {
  Award,
  Check,
  Heart,
  Instagram,
  Layers,
  Maximize2,
  ShieldCheck,
  Smile,
  UserCheck,
} from 'lucide-react';
import {CornerMenu} from './components/CornerMenu';
import {ResilientImage} from './components/ResilientImage';
import {ResultsLightbox} from './components/ResultsLightbox';
import {WhatsAppCtaButton, WhatsAppIcon} from './components/WhatsAppIcon';
import {
  ABOUT_HIGHLIGHTS,
  CONSULTATION_STEPS,
  EXPERT_INFO,
  GALLERY_RESULTS,
  TRUST_ITEMS,
  TrustItem,
} from './data/expertData';

function renderTrustIcon(icon: TrustItem['icon']) {
  const props = {className: 'w-5 h-5 text-[#9A744F]', strokeWidth: 1.6};
  switch (icon) {
    case 'user':
      return <UserCheck {...props} />;
    case 'smile':
      return <Smile {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'heart':
      return <Heart {...props} />;
  }
}

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white text-[#2C2621]">
      {/* Menu discreto fixo no canto superior direito */}
      <CornerMenu />

      {/* 1. HERO (primeira dobra) — branco predominante com detalhes em bege claro */}
      <header
        id="inicio"
        className="bg-white text-[#2C2621] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Apenas o nome dela acima, elegante e sem truncar */}
          <div className="pr-14 pb-7 sm:pb-9 border-b border-[#EFEAE2]">
            <p className="font-display text-3xl sm:text-[2.35rem] font-medium tracking-[0.01em] text-[#2C2621] leading-none">
              {EXPERT_INFO.name}
            </p>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Coluna editorial (copy em 1ª pessoa + CTA) */}
            <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
              <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#9A744F] mb-4">
                {EXPERT_INFO.profession}
                <span aria-hidden="true" className="mx-2 text-[#D8CBB8]">
                  ·
                </span>
                {EXPERT_INFO.registration}
                <span aria-hidden="true" className="mx-2 text-[#D8CBB8]">
                  ·
                </span>
                {EXPERT_INFO.city}
              </p>

              <h1
                className="font-display font-medium text-[#2C2621] tracking-[-0.01em] leading-[1.08] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Cuido da saúde e da estética do seu sorriso com{' '}
                <em className="italic font-normal text-[#7E5D3B]">
                  clareamento individualizado
                </em>{' '}
                e{' '}
                <em className="italic font-normal text-[#7E5D3B]">
                  facetas em resina
                </em>
                .
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#6B5E53] leading-relaxed max-w-xl">
                Atendimento direto comigo em {EXPERT_INFO.city}, sem pressa e sem
                protocolos padronizados — do primeiro exame ao resultado natural
                que respeita os traços do seu rosto.
              </p>

              <div className="mt-8 sm:mt-10">
                <WhatsAppCtaButton
                  label="Agendar primeira consulta gratuita"
                  microtext="Resposta rápida • Sem compromisso"
                />
              </div>
            </div>

            {/* Foto principal do Expert — limpa, sem bordas laterais */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] rounded-2xl overflow-hidden bg-white">
                <ResilientImage
                  src={EXPERT_INFO.heroImage}
                  alt="Dra. Hellen Passos, cirurgiã-dentista em Aracaju/SE"
                  loading="eager"
                  wrapperClassName="w-full h-full aspect-[4/5] lg:aspect-auto"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={EXPERT_INFO.displayTitle}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* 2. BLOCO "QUEM SOU EU" (autoridade pessoal) */}
        <section
          id="quem-sou-eu"
          className="py-16 sm:py-24 bg-white border-t border-[#EFEAE2]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-5">
                <div className="h-full min-h-[350px] sm:min-h-[430px] rounded-2xl overflow-hidden bg-white">
                  <ResilientImage
                    src={EXPERT_INFO.aboutImage}
                    alt="Dra. Hellen Passos em atendimento odontológico"
                    loading="lazy"
                    wrapperClassName="w-full h-full aspect-[4/5] lg:aspect-auto"
                    className="w-full h-full object-cover object-top"
                    fallbackTitle={EXPERT_INFO.displayTitle}
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#9A744F] mb-3">
                  Quem sou eu
                </p>

                <h2
                  className="font-display text-3xl sm:text-[2.65rem] font-medium text-[#2C2621] leading-[1.12]"
                  style={{textWrap: 'balance'}}
                >
                  Prazer, sou a Dra. Hellen Passos
                </h2>

                <div className="mt-6 space-y-4 text-base text-[#6B5E53] leading-relaxed max-w-xl">
                  <p>
                    Sou cirurgiã-dentista ({EXPERT_INFO.registration}), com{' '}
                    {EXPERT_INFO.education.toLowerCase()}. Acredito que cuidar do
                    sorriso exige escuta atenta antes de qualquer procedimento.
                  </p>
                  <p>
                    Aqui você não passa por uma linha de atendimento impessoal: eu
                    mesma avalio a saúde dos seus dentes, converso sobre o que
                    incomoda você e planejo cada detalhe para preservar a
                    naturalidade.
                  </p>
                </div>

                <ul className="mt-8 space-y-3.5 max-w-xl border-t border-[#EAE2D6] pt-6">
                  {ABOUT_HIGHLIGHTS.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#2C2621]"
                    >
                      <Check
                        className="w-4 h-4 text-[#9A744F] shrink-0 mt-1"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. BLOCO "RESULTADOS REAIS" (fotos limpas, sem bordas e sem legendas) */}
        <section
          id="resultados"
          className="py-16 sm:py-24 bg-white border-t border-[#EFEAE2]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#9A744F] mb-3">
                Resultados reais
              </p>
              <h2
                className="font-display text-3xl sm:text-[2.65rem] font-medium text-[#2C2621] leading-[1.12]"
                style={{textWrap: 'balance'}}
              >
                Transformações pensadas para parecerem suas desde o primeiro dia
              </h2>
              <p className="mt-4 text-base text-[#6B5E53] leading-relaxed">
                Cada sorriso tem uma anatomia única. Toque nas imagens para
                ampliar e observar os detalhes de acabamento, cor e harmonia.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-center">
              {GALLERY_RESULTS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Ampliar resultado ${index + 1}`}
                  className="group relative block w-full rounded-2xl overflow-hidden bg-white shadow-[0_14px_40px_-16px_rgba(44,38,33,0.14)] transition-shadow duration-200 hover:shadow-[0_20px_48px_-14px_rgba(44,38,33,0.2)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A744F]"
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    wrapperClassName="w-full"
                    className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-full bg-white/92 backdrop-blur-sm text-[#2C2621] shadow-md flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150"
                  >
                    <Maximize2 className="w-4 h-4" strokeWidth={1.6} />
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-6 text-xs text-[#6B5E53]">
              Resultados podem variar de pessoa para pessoa.
            </p>
          </div>
        </section>

        {/* 4. BLOCO "POR QUE CONFIAR EM MIM?" */}
        <section
          id="diferenciais"
          className="py-16 sm:py-24 bg-white border-t border-[#EFEAE2]"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#9A744F] mb-3">
                Por que confiar em mim?
              </p>
              <h2
                className="font-display text-3xl sm:text-[2.65rem] font-medium text-[#2C2621] leading-[1.12]"
                style={{textWrap: 'balance'}}
              >
                Cuidado individualizado, técnica e clareza em cada atendimento
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {TRUST_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white border border-[#EFEAE2] p-6 sm:p-7 flex flex-col gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F6F1EA] flex items-center justify-center">
                    {renderTrustIcon(item.icon)}
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#2C2621]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#6B5E53] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CTA INTERMEDIÁRIO (quebra de objeção) */}
        <section className="py-14 sm:py-20 bg-white text-[#2C2621] border-y border-[#EFEAE2]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <h2
                  className="font-display text-3xl sm:text-4xl font-medium text-[#2C2621] leading-[1.15]"
                  style={{textWrap: 'balance'}}
                >
                  Ainda em dúvida se o seu caso pede clareamento ou facetas em
                  resina?
                </h2>
                <p className="mt-3 text-base text-[#6B5E53] leading-relaxed max-w-xl">
                  Você não precisa decidir sozinho antes da avaliação. Na
                  primeira consulta gratuita, eu olho o seu sorriso de perto e
                  explico com sinceridade o que funciona melhor para você.
                </p>
              </div>
              <div className="lg:col-span-5 lg:flex lg:justify-end">
                <WhatsAppCtaButton
                  label="Agendar primeira consulta gratuita"
                  microtext="Resposta rápida • Sem compromisso"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. BLOCO "COMO FUNCIONA A PRIMEIRA CONSULTA" */}
        <section id="como-funciona" className="py-16 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#9A744F] mb-3">
                Como funciona
              </p>
              <h2
                className="font-display text-3xl sm:text-[2.65rem] font-medium text-[#2C2621] leading-[1.12]"
                style={{textWrap: 'balance'}}
              >
                Sua primeira consulta gratuita em {EXPERT_INFO.city}, em 3 passos
                simples
              </h2>
              <p className="mt-4 text-base text-[#6B5E53] leading-relaxed">
                Um processo direto, acolhedor e sem compromisso para você entender
                suas opções com tranquilidade.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {CONSULTATION_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl bg-white border border-[#EFEAE2] p-6 sm:p-7 flex flex-col gap-3"
                >
                  <span className="font-display text-4xl font-medium italic text-[#9A744F] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[#2C2621]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#6B5E53] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. CTA FINAL (decisão) */}
        <section className="py-16 sm:py-24 bg-white text-[#2C2621] border-t border-[#EFEAE2]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#9A744F] mb-3">
                Primeira consulta gratuita em {EXPERT_INFO.city}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-medium text-[#2C2621] leading-[1.1]"
                style={{textWrap: 'balance'}}
              >
                Vamos conversar sobre o seu sorriso?
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#6B5E53] leading-relaxed">
                Reserve agora a sua primeira consulta gratuita e sem compromisso
                diretamente pelo WhatsApp. Será um prazer atender você.
              </p>

              <div className="mt-8">
                <WhatsAppCtaButton
                  label="Agendar primeira consulta gratuita"
                  microtext="Atendimento direto com a Dra. Hellen Passos • Sem compromisso"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. RODAPÉ SIMPLES */}
      <footer className="bg-white text-[#2C2621] pt-12 pb-24 sm:pb-12 border-t border-[#EFEAE2]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div className="space-y-1.5">
            <p className="font-display text-2xl font-medium text-[#2C2621]">
              {EXPERT_INFO.name}
            </p>
            <p className="text-sm text-[#6B5E53]">
              {EXPERT_INFO.profession}
              <span aria-hidden="true" className="mx-2 text-[#9A744F]/50">
                ·
              </span>
              {EXPERT_INFO.registration}
            </p>
            <p className="text-sm text-[#6B5E53]">{EXPERT_INFO.city}</p>
          </div>

          <div className="flex flex-col sm:items-end gap-4">
            <div className="flex flex-wrap items-center gap-5 text-sm">
              <a
                href={EXPERT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#2C2621] hover:text-[#9A744F] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.6} />
                <span>Instagram ({EXPERT_INFO.instagramHandle})</span>
              </a>
              <a
                href={EXPERT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#2C2621] hover:text-[#188040] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
            <p className="text-xs text-[#6B5E53]">
              © {new Date().getFullYear()} {EXPERT_INFO.name}
            </p>
          </div>
        </div>
      </footer>

      {/* Lightbox para galeria de resultados */}
      <ResultsLightbox
        items={GALLERY_RESULTS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(index) => setLightboxIndex(index)}
      />

      {/* Botão flutuante fixo do WhatsApp no canto inferior direito */}
      <a
        href={EXPERT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar pelo WhatsApp e agendar primeira consulta gratuita"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 min-w-[56px] min-h-[56px] rounded-full bg-[#25D366] text-white flex items-center justify-center whatsapp-fab-pulse transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
