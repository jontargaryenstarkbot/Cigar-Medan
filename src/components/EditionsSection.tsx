import { useEffect, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  BOX_FORMATS,
  EDITIONS,
  type BoxFormatId,
  type EditionId,
  type PurchasableEditionId,
} from '../data/catalog';
import { calculateLineUnitPrice, formatIDR, formatUSD } from '../utils/allocation';
import { EditorialImage } from './EditorialImage';

interface EditionsSectionProps {
  activeEdition: EditionId;
  onSelectEdition: (id: EditionId) => void;
  onAddToAllocation: (editionId: PurchasableEditionId, formatId: BoxFormatId) => void;
  onInquireLeaf: () => void;
}

const EDITION_ORDER: EditionId[] = ['special', 'signature', 'leaf'];

export function EditionsSection({
  activeEdition,
  onSelectEdition,
  onAddToAllocation,
  onInquireLeaf,
}: EditionsSectionProps) {
  const [selectedFormat, setSelectedFormat] = useState<BoxFormatId>('collector');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [activeEdition]);

  const edition = EDITIONS[activeEdition];
  const currentPhoto = edition.gallery[activePhotoIndex] ?? edition.gallery[0];
  const priceInfo = edition.purchasable
    ? calculateLineUnitPrice(edition.id as PurchasableEditionId, selectedFormat)
    : null;

  const handleAdd = () => {
    if (!edition.purchasable) return;
    onAddToAllocation(edition.id as PurchasableEditionId, selectedFormat);
    const addedKey = `${edition.id}:${selectedFormat}`;
    setJustAddedKey(addedKey);
    window.setTimeout(() => {
      setJustAddedKey((curr) => (curr === addedKey ? null : curr));
    }, 1800);
  };

  const isRecentlyAdded = justAddedKey === `${edition.id}:${selectedFormat}`;

  return (
    <section
      id="editions"
      className="scroll-mt-16 border-b border-[#F4EFE6]/10 bg-[#0B0A09] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header + Interactive Edition Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs text-[#DFBA7A]">Small-Batch Releases · Medan Workshop</p>
            <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-[#F4EFE6] sm:text-4xl lg:text-5xl">
              The Editions & Authentic Leaf
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select Warisan Tanah Deli edition"
            className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-[#F4EFE6]/12 bg-[#13110F] p-1"
          >
            {EDITION_ORDER.map((id) => {
              const item = EDITIONS[id];
              const isSelected = activeEdition === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectEdition(id)}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    isSelected
                      ? 'bg-[#C89B54] text-[#0B0A09]'
                      : 'text-[#B8AEA1] hover:text-[#F4EFE6]'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Contiguous Showcase & Purchase Module */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Authentic Multi-Angle Studio Stage + Interactive Filmstrip */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <figure className="overflow-hidden rounded-sm border border-[#F4EFE6]/12 bg-[#13110F] shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
              <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#0E0C0A] sm:aspect-[4/4.6]">
                <EditorialImage
                  key={currentPhoto.src}
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  fallbackTitle={edition.name}
                  vignette="editorial"
                  className={`h-full w-full transition-all duration-500 ${
                    currentPhoto.aspect === 'landscape'
                      ? 'object-contain bg-[#0E0C0A] p-2 sm:p-4 brightness-[0.97] contrast-[1.03]'
                      : 'object-cover object-center brightness-[0.96] contrast-[1.04] hover:scale-[1.02]'
                  }`}
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F4EFE6]/10 bg-[#110F0D] px-5 py-3.5 text-xs text-[#B8AEA1]">
                <span>{currentPhoto.caption}</span>
                <span className="font-mono text-[#DFBA7A] whitespace-nowrap shrink-0 tabular-nums">
                  {String(activePhotoIndex + 1).padStart(2, '0')} /{' '}
                  {String(edition.gallery.length).padStart(2, '0')}
                </span>
              </figcaption>
            </figure>

            {/* Interactive Thumbnail Strip for All Authentic Angles */}
            {edition.gallery.length > 1 && (
              <div
                className="grid grid-cols-5 gap-2.5 sm:gap-3"
                role="group"
                aria-label={`${edition.name} photograph gallery`}
              >
                {edition.gallery.map((photo, idx) => {
                  const isCurrent = idx === activePhotoIndex;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      aria-label={`View ${edition.name} photo ${idx + 1}: ${photo.caption}`}
                      aria-pressed={isCurrent}
                      className={`group relative aspect-[3/4] overflow-hidden rounded-sm border transition-all ${
                        isCurrent
                          ? 'border-[#C89B54] ring-1 ring-[#C89B54]/40'
                          : 'border-[#F4EFE6]/12 opacity-70 hover:border-[#F4EFE6]/35 hover:opacity-100'
                      }`}
                    >
                      <EditorialImage
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase & Specification Module */}
          <div className="flex flex-col justify-between rounded-sm border border-[#F4EFE6]/12 bg-[#13110F] p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="text-xs text-[#B8AEA1]">{edition.categoryMeta}</p>

              <h3 className="mt-2 font-display text-3xl font-medium text-[#F4EFE6] sm:text-4xl">
                {edition.name}
              </h3>

              <p className="mt-1 font-display text-lg italic text-[#DFBA7A]">
                {edition.indonesianSubtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#D8D0C5]">{edition.description}</p>

              {/* Three Craft Highlights */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#F4EFE6]/10 pt-5 sm:grid-cols-3">
                {edition.galleryNotes.map((note) => (
                  <div key={note.title}>
                    <h4 className="font-sans text-xs font-semibold text-[#F4EFE6]">{note.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A3998C]">{note.detail}</p>
                  </div>
                ))}
              </div>

              {/* Specification Table */}
              <dl className="mt-6 divide-y divide-[#F4EFE6]/10 border-y border-[#F4EFE6]/10">
                {edition.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                  >
                    <dt className="text-xs text-[#A3998C]">{spec.label}</dt>
                    <dd className="text-right font-mono text-xs text-[#F4EFE6] sm:text-sm tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Interactive Format Selector for Purchasable Editions */}
              {edition.purchasable && (
                <div className="mt-6">
                  <p className="text-xs font-medium text-[#B8AEA1]">Presentation Format</p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5">
                    {BOX_FORMATS.map((fmt) => {
                      const active = selectedFormat === fmt.id;
                      const unit = calculateLineUnitPrice(
                        edition.id as PurchasableEditionId,
                        fmt.id
                      );
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => setSelectedFormat(fmt.id)}
                          aria-pressed={active}
                          className={`flex min-h-[48px] items-center justify-between gap-4 rounded-sm border px-4 py-3 text-left transition-colors ${
                            active
                              ? 'border-[#C89B54] bg-[#1C1915] text-[#F4EFE6]'
                              : 'border-[#F4EFE6]/12 bg-[#0B0A09]/40 text-[#B8AEA1] hover:border-[#F4EFE6]/30 hover:text-[#F4EFE6]'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-medium text-[#F4EFE6]">
                              {fmt.label}
                            </span>
                            <span className="block text-xs text-[#A3998C]">{fmt.note}</span>
                          </div>
                          <span className="font-mono text-sm text-[#DFBA7A] whitespace-nowrap shrink-0 tabular-nums">
                            {formatIDR(unit.idr)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Pricing & Primary CTA */}
            <div className="mt-7 border-t border-[#F4EFE6]/10 pt-6">
              {edition.purchasable && priceInfo ? (
                <>
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#A3998C]">Small-Batch Allocation</p>
                      <p className="mt-1 font-mono text-2xl text-[#F4EFE6] tabular-nums">
                        {formatIDR(priceInfo.idr)}
                      </p>
                    </div>
                    <p className="font-mono text-xs text-[#B8AEA1] tabular-nums">
                      Approx. {formatUSD(priceInfo.usd)} USD · {priceInfo.sticks} sticks
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#C89B54] px-6 py-3 text-sm font-semibold text-[#0B0A09] transition-colors hover:bg-[#DFBA7A] whitespace-nowrap"
                  >
                    {isRecentlyAdded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Added to Allocation</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add {edition.name} to Allocation</span>
                      </>
                    )}
                  </button>
                </>
              ) : (
                <>
                  <p className="text-xs leading-relaxed text-[#B8AEA1]">
                    Authentic PTPN Deli wrapper leaves are reserved exclusively for our hand-rolled
                    editions and private provenance tastings in Medan.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => onSelectEdition('special')}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-sm bg-[#C89B54] px-5 py-2.5 text-sm font-semibold text-[#0B0A09] transition-colors hover:bg-[#DFBA7A] whitespace-nowrap"
                    >
                      View Special Edition
                    </button>
                    <button
                      type="button"
                      onClick={onInquireLeaf}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-sm border border-[#F4EFE6]/20 px-5 py-2.5 text-sm font-medium text-[#F4EFE6] transition-colors hover:border-[#C89B54] hover:text-[#DFBA7A] whitespace-nowrap"
                    >
                      Inquire Leaf Provenance
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
