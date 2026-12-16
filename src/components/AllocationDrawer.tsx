import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { BOX_FORMATS, EDITIONS } from '../data/catalog';
import {
  calculateLineUnitPrice,
  formatIDR,
  formatUSD,
  generateAllocationCode,
  getBagSummary,
  validateDrawerCheckout,
  type BagItem,
} from '../utils/allocation';

interface AllocationDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearBag: () => void;
}

export function AllocationDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearBag,
}: AllocationDrawerProps) {
  const [recipientName, setRecipientName] = useState('');
  const [recipientContact, setRecipientContact] = useState('');
  const [errors, setErrors] = useState<{ recipientName?: string; recipientContact?: string }>({});
  const [orderConfirmation, setOrderConfirmation] = useState<{
    code: string;
    name: string;
    totalIDR: number;
    totalSticks: number;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const summary = getBagSummary(items);

  const handleReserveSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateDrawerCheckout(recipientName, recipientContact);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const code = generateAllocationCode(`${recipientName}:${recipientContact}:${summary.totalIDR}`);
    setOrderConfirmation({
      code,
      name: recipientName.trim(),
      totalIDR: summary.totalIDR,
      totalSticks: summary.totalSticks,
    });
    onClearBag();
    setRecipientName('');
    setRecipientContact('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close Allocation Bag backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
      />

      {/* Slide-over panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="allocation-drawer-title"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#F4EFE6]/12 bg-[#13110F] text-[#F4EFE6]"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#F4EFE6]/10 px-6 py-5">
          <div>
            <h2 id="allocation-drawer-title" className="font-display text-2xl font-medium">
              Collector’s Allocation
            </h2>
            <p className="text-xs text-[#A3998C] tabular-nums">
              {summary.totalBoxes} {summary.totalBoxes === 1 ? 'box' : 'boxes'} ·{' '}
              {summary.totalSticks} hand-rolled sticks
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Allocation Bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F4EFE6]/15 text-[#B8AEA1] transition-colors hover:border-[#C89B54] hover:text-[#F4EFE6]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orderConfirmation ? (
            <div className="rounded-sm border border-[#C89B54]/40 bg-[#1A1611] p-6" role="status">
              <div className="flex items-center gap-2.5 text-[#DFBA7A]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p className="font-mono text-xs tabular-nums">
                  Reservation #{orderConfirmation.code} Confirmed
                </p>
              </div>
              <h3 className="mt-3 font-display text-2xl text-[#F4EFE6]">
                Reserved for {orderConfirmation.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#D8D0C5] tabular-nums">
                {orderConfirmation.totalSticks} sticks ({formatIDR(orderConfirmation.totalIDR)})
                have been queued in the Medan home-production ledger. Elbunno Patron will confirm
                humidified dispatch details directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderConfirmation(null);
                  onClose();
                }}
                className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#C89B54] px-4 py-2 text-xs font-semibold text-[#0B0A09] transition-colors hover:bg-[#DFBA7A]"
              >
                Return to Showcase
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <p className="font-display text-2xl text-[#F4EFE6]">Your allocation is empty</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#B8AEA1]">
                Select the Special Edition or Signature Edition to reserve a small-batch box from
                Tanah Deli.
              </p>
              <a
                href="#editions"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#C89B54] px-5 py-2.5 text-xs font-semibold text-[#0B0A09] transition-colors hover:bg-[#DFBA7A] whitespace-nowrap"
              >
                Browse Editions
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#F4EFE6]/10" aria-label="Selected allocation items">
              {items.map((item) => {
                const edition = EDITIONS[item.editionId];
                const format = BOX_FORMATS.find((f) => f.id === item.formatId) ?? BOX_FORMATS[0];
                const unit = calculateLineUnitPrice(item.editionId, item.formatId);
                const lineIDR = unit.idr * item.qty;

                return (
                  <li key={item.key} className="py-5 first:pt-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-display text-xl font-medium text-[#F4EFE6]">
                          {edition.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#B8AEA1]">{format.label}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.key)}
                        aria-label={`Remove ${edition.name} ${format.label}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#A3998C] transition-colors hover:bg-[#1C1915] hover:text-[#E58A73]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div className="inline-flex items-center rounded-sm border border-[#F4EFE6]/15 bg-[#0B0A09]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity for ${edition.name} ${format.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#B8AEA1] transition-colors hover:text-[#F4EFE6]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span
                          className="min-w-[2.25rem] text-center font-mono text-xs text-[#F4EFE6] tabular-nums"
                          aria-label={`Quantity ${item.qty}`}
                        >
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity for ${edition.name} ${format.label}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#B8AEA1] transition-colors hover:text-[#F4EFE6]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="font-mono text-sm text-[#DFBA7A] tabular-nums">
                        {formatIDR(lineIDR)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Drawer Footer Checkout */}
        {items.length > 0 && !orderConfirmation && (
          <div className="border-t border-[#F4EFE6]/10 bg-[#0F0D0B] px-6 py-5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs text-[#B8AEA1]">Estimated Total</span>
              <div className="text-right">
                <p className="font-mono text-lg text-[#F4EFE6] tabular-nums">
                  {formatIDR(summary.totalIDR)}
                </p>
                <p className="font-mono text-xs text-[#A3998C] tabular-nums">
                  Approx. {formatUSD(summary.totalUSD)} USD
                </p>
              </div>
            </div>

            <form onSubmit={handleReserveSubmit} noValidate className="mt-4 space-y-3">
              <div>
                <label htmlFor="drawer-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="drawer-name"
                  type="text"
                  value={recipientName}
                  onChange={(e) => {
                    setRecipientName(e.target.value);
                    if (errors.recipientName) {
                      setErrors((prev) => ({ ...prev, recipientName: undefined }));
                    }
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.recipientName)}
                  className="min-h-[42px] w-full rounded-sm border border-[#F4EFE6]/15 bg-[#161310] px-3 py-2 text-xs text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C89B54] focus:outline-none"
                />
                {errors.recipientName && (
                  <p role="alert" className="mt-1 text-xs text-[#E58A73]">
                    {errors.recipientName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="drawer-contact" className="sr-only">
                  WhatsApp or Email
                </label>
                <input
                  id="drawer-contact"
                  type="text"
                  value={recipientContact}
                  onChange={(e) => {
                    setRecipientContact(e.target.value);
                    if (errors.recipientContact) {
                      setErrors((prev) => ({ ...prev, recipientContact: undefined }));
                    }
                  }}
                  placeholder="WhatsApp number or email"
                  aria-invalid={Boolean(errors.recipientContact)}
                  className="min-h-[42px] w-full rounded-sm border border-[#F4EFE6]/15 bg-[#161310] px-3 py-2 text-xs text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C89B54] focus:outline-none"
                />
                {errors.recipientContact && (
                  <p role="alert" className="mt-1 text-xs text-[#E58A73]">
                    {errors.recipientContact}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#C89B54] px-5 py-2.5 text-sm font-semibold text-[#0B0A09] transition-colors hover:bg-[#DFBA7A] whitespace-nowrap"
              >
                Confirm Batch Reservation
              </button>
            </form>
          </div>
        )}
      </aside>
    </div>
  );
}
