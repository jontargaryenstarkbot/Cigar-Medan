import { useEffect, useState } from 'react';
import { AllocationDrawer } from './components/AllocationDrawer';
import { AllocationSection } from './components/AllocationSection';
import { EditionsSection } from './components/EditionsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { TastingSection } from './components/TastingSection';
import type { BoxFormatId, EditionId, PurchasableEditionId } from './data/catalog';
import {
  addBagItem,
  getBagSummary,
  removeBagItem,
  updateBagItemQty,
  type BagItem,
} from './utils/allocation';

const STORAGE_KEY = 'wtd_allocation_bag_v1';

function loadInitialBag(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is BagItem =>
        item &&
        typeof item.key === 'string' &&
        (item.editionId === 'special' || item.editionId === 'signature') &&
        (item.formatId === 'sampler' ||
          item.formatId === 'collector' ||
          item.formatId === 'patron') &&
        typeof item.qty === 'number' &&
        item.qty > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [activeEdition, setActiveEdition] = useState<EditionId>('special');
  const [prefilledInquiryEdition, setPrefilledInquiryEdition] = useState<
    EditionId | 'private-tasting'
  >('special');
  const [bag, setBag] = useState<BagItem[]>(() => loadInitialBag());
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota or sandbox errors cleanly
    }
  }, [bag]);

  const bagSummary = getBagSummary(bag);

  const handleAddToAllocation = (editionId: PurchasableEditionId, formatId: BoxFormatId) => {
    setBag((prev) => addBagItem(prev, editionId, formatId));
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBag((prev) => updateBagItemQty(prev, key, delta));
  };

  const handleRemoveItem = (key: string) => {
    setBag((prev) => removeBagItem(prev, key));
  };

  const handleClearBag = () => {
    setBag([]);
  };

  const handleInquireLeaf = () => {
    setPrefilledInquiryEdition('leaf');
    const el = document.getElementById('allocation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F4EFE6]">
      <Header bagCount={bagSummary.totalBoxes} onOpenDrawer={() => setDrawerOpen(true)} />

      <main>
        <HeroSection />
        <EditionsSection
          activeEdition={activeEdition}
          onSelectEdition={setActiveEdition}
          onAddToAllocation={handleAddToAllocation}
          onInquireLeaf={handleInquireLeaf}
        />
        <TastingSection />
        <HeritageSection />
        <AllocationSection prefilledEdition={prefilledInquiryEdition} />
      </main>

      <Footer />

      <AllocationDrawer
        open={drawerOpen}
        items={bag}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
