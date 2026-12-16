import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import { initDeliMistCanvas } from '../webgl/deliMistCanvas';
import { EditorialImage } from './EditorialImage';

const PROVENANCE_LEDGER = [
  { label: 'Estate Origin', value: 'PTPN Tanah Deli, Medan' },
  { label: 'Sanction & Patronage', value: 'Walikota Medan · Istana Maimun' },
  { label: 'Flavor Architecture', value: 'Earthy · Woody · Spicy' },
  { label: 'Curated Pairings', value: 'Aged Red Wine · Sumatra Coffee' },
];

export function HeroSection() {
  const mistCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cleanup = initDeliMistCanvas(mistCanvasRef.current);
    return cleanup;
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#F4EFE6]/10 bg-[#0B0A09]"
    >
      {/* Ethereal WebGL volcanic mist backdrop */}
      <canvas
        ref={mistCanvasRef}
        data-testid="deli-mist-canvas"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
      />

      {/* Main 12-column editorial split hero */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-14 sm:pt-20 lg:px-10 lg:pb-20 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Copy & CTA */}
          <div className="lg:col-span-6">
            <p className="text-xs tracking-wide text-[#DFBA7A] sm:text-sm">
              RC Royal Cigar · Medan, North Sumatra · Elbunno Patron
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-medium leading-[1.05] tracking-tight text-[#F4EFE6]">
              Volcanic Earth, Rolled by Hand in Tanah Deli
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D8D0C5] sm:text-lg">
              Crafted from authentic Sumatran Deli wrapper leaf prized across Europe for over a
              century. Earthy, woody, and softly spiced—an Indonesian cigar whose composure stands
              shoulder to shoulder with Cuba.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#editions"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#C89B54] px-6 py-3 text-sm font-semibold text-[#0B0A09] transition-colors hover:bg-[#DFBA7A] whitespace-nowrap shrink-0"
              >
                <span>Explore Editions</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#heritage"
                className="inline-flex min-h-[46px] items-center border-b border-[#F4EFE6]/30 px-1 py-2 text-sm text-[#F4EFE6] transition-colors hover:border-[#C89B54] hover:text-[#DFBA7A] whitespace-nowrap shrink-0"
              >
                Read the Medan Heritage
              </a>
            </div>
          </div>

          {/* Right: Original Bespoke Royal Deli Black-Lacquer Humidor seamlessly framed */}
          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-sm border border-[#C89B54]/20 bg-[#120F0D] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <EditorialImage
                  src={HERO_IMAGE}
                  alt="Royal Deli Authentic Cigar bespoke black-lacquer presentation box with gold crest, six hand-rolled cigars, cutter, and torch lighter"
                  loading="eager"
                  vignette="editorial"
                  className="h-full w-full object-cover object-center brightness-[0.97] contrast-[1.03] transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F4EFE6]/10 bg-[#0F0D0B]/95 px-5 py-3 text-xs text-[#B8AEA1]">
                <span>Royal Deli Authentic Cigar · Bespoke Patron Humidor</span>
                <span className="font-mono text-[#DFBA7A] whitespace-nowrap shrink-0">
                  Warisan Sebuah Negeri
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column provenance ledger anchored beneath the hero split */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#F4EFE6]/15 pt-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-0">
          {PROVENANCE_LEDGER.map((item, idx) => (
            <div
              key={item.label}
              className={`lg:px-6 ${
                idx === 0 ? 'lg:pl-0' : 'lg:border-l lg:border-[#F4EFE6]/12'
              }`}
            >
              <p className="text-xs text-[#A3998C]">{item.label}</p>
              <p className="mt-1.5 font-display text-lg font-medium text-[#F4EFE6] sm:text-xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
