import { useState } from 'react';
import { PAIRING_IMAGE, PAIRING_JOURNEYS, type PairingId } from '../data/catalog';
import { EditorialImage } from './EditorialImage';

export function TastingSection() {
  const [pairing, setPairing] = useState<PairingId>('wine');
  const activeJourney = PAIRING_JOURNEYS[pairing];

  return (
    <section
      id="tasting"
      className="scroll-mt-16 border-b border-[#F4EFE6]/10 bg-[#110F0D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Pairing Toggle */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs text-[#DFBA7A]">Sensory Architecture · Earthy, Woody, Spicy</p>
            <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-[#F4EFE6] sm:text-4xl lg:text-5xl">
              Crafted for Wine & Sumatra Coffee
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose pairing ritual"
            className="inline-flex items-center gap-1 rounded-sm border border-[#F4EFE6]/12 bg-[#0B0A09] p-1 self-start lg:self-auto"
          >
            {(['wine', 'coffee'] as PairingId[]).map((id) => {
              const selected = pairing === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setPairing(id)}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    selected
                      ? 'bg-[#C89B54] text-[#0B0A09]'
                      : 'text-[#B8AEA1] hover:text-[#F4EFE6]'
                  }`}
                >
                  {PAIRING_JOURNEYS[id].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Sensory Split */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Authentic Mahogany Study Portrait + Maker's Testimony */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <figure className="overflow-hidden rounded-sm border border-[#F4EFE6]/12 bg-[#0B0A09] shadow-[0_18px_48px_rgba(0,0,0,0.45)]">
              <div className="aspect-[3/4] w-full max-h-[540px] overflow-hidden">
                <EditorialImage
                  src={PAIRING_IMAGE}
                  alt="RC Royal Cigar wrapped in embossed gold foil inside a crystal presentation tube standing beside leather classics and a cut-crystal glass"
                  fallbackTitle="RC Royal Cigar Pairing Ritual"
                  vignette="editorial"
                  className="h-full w-full object-cover object-center brightness-[0.97] contrast-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 border-t border-[#F4EFE6]/10 px-5 py-3 text-xs text-[#B8AEA1]">
                <span>Gold-Foil Reserve Tube · Evening Study Ritual</span>
                <span className="font-mono text-[#DFBA7A] whitespace-nowrap shrink-0">
                  RC Royal Cigar
                </span>
              </figcaption>
            </figure>

            {/* Attributable Maker Testimony — subtle all-around hairline border */}
            <blockquote className="rounded-sm border border-[#F4EFE6]/12 bg-[#161310] p-6">
              <p className="font-display text-xl italic leading-relaxed text-[#F4EFE6]">
                “Our profile is earthy, woody, and spicy—shaped unmistakably by Indonesian soil. It
                pairs seamlessly with aged red wine or a cup of rich coffee, carrying an
                international quality that stands beside Cuba.”
              </p>
              <footer className="mt-4 flex items-center justify-between gap-3 border-t border-[#F4EFE6]/10 pt-3.5 text-xs text-[#B8AEA1]">
                <span className="font-medium text-[#DFBA7A]">Elbunno Patron</span>
                <span>Master Roller · Warisan Tanah Deli, Medan</span>
              </footer>
            </blockquote>
          </div>

          {/* Right: Dynamic Pairing Notes, Three Thirds, and Flavor Intensity */}
          <div className="flex flex-col justify-between rounded-sm border border-[#F4EFE6]/12 bg-[#161310] p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs text-[#B8AEA1]">{activeJourney.subtitle}</p>
              <h3 className="mt-2 font-display text-3xl font-medium text-[#F4EFE6]">
                {activeJourney.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D8D0C5]">{activeJourney.summary}</p>
              <p className="mt-3 font-mono text-xs text-[#DFBA7A]">
                Recommended Pour: {activeJourney.recommendedPour}
              </p>

              {/* Three Thirds Progression */}
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#F4EFE6]/10 pt-7 sm:grid-cols-3">
                {activeJourney.thirds.map((third) => (
                  <div key={third.stage}>
                    <p className="font-mono text-xs text-[#DFBA7A]">{third.stage}</p>
                    <h4 className="mt-1.5 font-display text-xl font-medium text-[#F4EFE6]">
                      {third.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#B8AEA1]">{third.notes}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Hairline Tasting Balance Bars */}
            <div className="mt-8 border-t border-[#F4EFE6]/10 pt-7">
              <p className="text-xs font-medium text-[#B8AEA1]">Palate Balance (10-Point Scale)</p>
              <div className="mt-4 space-y-4">
                {activeJourney.intensities.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-baseline justify-between gap-4 text-xs">
                      <span className="font-medium text-[#F4EFE6]">
                        {metric.label}{' '}
                        <span className="font-normal text-[#A3998C]">· {metric.descriptor}</span>
                      </span>
                      <span className="font-mono text-[#DFBA7A] tabular-nums">
                        {metric.score} / 10
                      </span>
                    </div>
                    <div
                      className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0B0A09]"
                      aria-hidden="true"
                    >
                      <div
                        className="h-full origin-left bg-[#C89B54] transition-transform duration-300"
                        style={{ transform: `scaleX(${metric.score / 10})` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
