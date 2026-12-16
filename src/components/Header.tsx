import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  onOpenDrawer: () => void;
}

const NAV_LINKS = [
  { href: '#editions', label: 'Editions' },
  { href: '#tasting', label: 'Tasting' },
  { href: '#heritage', label: 'Heritage' },
  { href: '#allocation', label: 'Inquire' },
];

export function Header({ bagCount, onOpenDrawer }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#F4EFE6]/10 bg-[#0B0A09]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 md:gap-8 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-medium tracking-wide text-[#F4EFE6] transition-colors hover:text-[#DFBA7A] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          Warisan Tanah Deli
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm text-[#B8AEA1]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-[#F4EFE6] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#C89B54] after:transition-transform hover:after:scale-x-100 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={
              bagCount > 0
                ? `Open Allocation Bag with ${bagCount} ${bagCount === 1 ? 'box' : 'boxes'}`
                : 'Open Allocation Bag'
            }
            className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#C89B54] px-3 py-2 text-xs font-semibold tracking-wide text-[#0B0A09] transition-colors hover:bg-[#DFBA7A] whitespace-nowrap shrink-0 tabular-nums sm:px-4"
          >
            {bagCount > 0 ? (
              `Allocation (${bagCount})`
            ) : (
              <>
                <span className="sm:hidden">Allocation</span>
                <span className="hidden sm:inline">Reserve Allocation</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F4EFE6]/15 text-[#F4EFE6] transition-colors hover:border-[#C89B54]/60 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#F4EFE6]/10 bg-[#13110F] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm text-[#F4EFE6] transition-colors hover:text-[#DFBA7A]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
