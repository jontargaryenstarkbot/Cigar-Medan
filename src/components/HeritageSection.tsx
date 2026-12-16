import {
  ATELIER_ARCHIVE_TRIPTYCH,
  HERITAGE_CHAPTERS,
  HERITAGE_LANDSCAPE_IMAGE,
} from '../data/catalog';
import { EditorialImage } from './EditorialImage';

export function HeritageSection() {
  return (
    <section
      id="heritage"
      className="scroll-mt-16 border-b border-[#F4EFE6]/10 bg-[#0B0A09] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Intro */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs text-[#DFBA7A]">
              Provenance & Royal Endorsement · Medan, North Sumatra
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-[#F4EFE6] sm:text-4xl lg:text-5xl">
              From European Auction Houses to Istana Maimun
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#B8AEA1] lg:col-span-5">
            Deli tobacco is not a passing craft—it is the foundation upon which Medan rose to
            prominence. Every hand-rolled batch honors that lineage with authorized PTPN leaf and
            royal recognition from the Sultanate of Deli.
          </p>
        </div>

        {/* Authentic 3-Piece Atelier Archive Triptych (Portrait-matched) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ATELIER_ARCHIVE_TRIPTYCH.map((card) => (
            <figure
              key={card.title}
              className="group overflow-hidden rounded-sm border border-[#F4EFE6]/12 bg-[#13110F]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#0E0C0A]">
                <EditorialImage
                  src={card.src}
                  alt={card.alt}
                  fallbackTitle={card.title}
                  vignette="editorial"
                  className="h-full w-full object-cover object-center brightness-[0.95] contrast-[1.04] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="border-t border-[#F4EFE6]/10 px-5 py-4">
                <p className="text-xs text-[#DFBA7A]">{card.kicker}</p>
                <p className="mt-1 font-display text-xl font-medium text-[#F4EFE6]">{card.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 4 Editorial Heritage Chapters */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#F4EFE6]/10 pt-10 md:grid-cols-2 lg:grid-cols-4">
          {HERITAGE_CHAPTERS.map((chapter) => (
            <article key={chapter.index} className="flex flex-col">
              <p className="font-mono text-xs text-[#DFBA7A] tabular-nums">{chapter.index}.</p>
              <h3 className="mt-2.5 font-display text-2xl font-medium text-[#F4EFE6]">
                {chapter.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B8AEA1]">{chapter.body}</p>
            </article>
          ))}
        </div>

        {/* Cinematic Geographic Origin Banner */}
        <figure className="mt-12 overflow-hidden rounded-sm border border-[#F4EFE6]/10 bg-[#13110F]">
          <div className="aspect-[21/9] w-full overflow-hidden">
            <EditorialImage
              src={HERITAGE_LANDSCAPE_IMAGE}
              alt="Misty dawn sunlight over lush North Sumatra volcanic tobacco plantations in Tanah Deli with royal Malay-Deli arches inspired by Istana Maimun in the distance"
              fallbackTitle="Tanah Deli Plantations & Istana Maimun"
              vignette="subtle"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4EFE6]/10 px-6 py-4 text-xs text-[#B8AEA1]">
            <span>
              North Sumatra volcanic terroir — where Tanah Deli leaf matures under equatorial mist.
            </span>
            <span className="font-mono text-[#DFBA7A]">3.5952° N · 98.6722° E · Tanah Deli</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
