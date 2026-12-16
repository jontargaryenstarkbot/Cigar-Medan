import {
  BOX_FORMATS,
  EDITIONS,
  type BoxFormatId,
  type EditionId,
  type PurchasableEditionId,
} from '../data/catalog';

export interface BagItem {
  key: string;
  editionId: PurchasableEditionId;
  formatId: BoxFormatId;
  qty: number;
}

export interface BagSummary {
  totalSticks: number;
  totalBoxes: number;
  totalIDR: number;
  totalUSD: number;
}

export interface InquiryFormInput {
  fullName: string;
  contact: string;
  edition: EditionId | 'private-tasting';
  pairing: 'wine' | 'coffee' | 'both';
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: {
    recipientName?: string;
    recipientContact?: string;
  };
}

export function getItemKey(editionId: PurchasableEditionId, formatId: BoxFormatId): string {
  return `${editionId}:${formatId}`;
}

export function calculateLineUnitPrice(
  editionId: PurchasableEditionId,
  formatId: BoxFormatId
): { idr: number; usd: number; sticks: number } {
  const edition = EDITIONS[editionId];
  const format = BOX_FORMATS.find((f) => f.id === formatId) ?? BOX_FORMATS[0];
  return {
    idr: Math.round((edition.basePriceIDR * format.multiplier) / 5000) * 5000,
    usd: Math.round(edition.basePriceUSD * format.multiplier),
    sticks: format.sticks,
  };
}

export function addBagItem(
  items: BagItem[],
  editionId: PurchasableEditionId,
  formatId: BoxFormatId
): BagItem[] {
  const key = getItemKey(editionId, formatId);
  const existing = items.find((item) => item.key === key);
  if (existing) {
    return items.map((item) =>
      item.key === key ? { ...item, qty: Math.min(20, item.qty + 1) } : item
    );
  }
  return [...items, { key, editionId, formatId, qty: 1 }];
}

export function updateBagItemQty(items: BagItem[], key: string, delta: number): BagItem[] {
  return items
    .map((item) =>
      item.key === key ? { ...item, qty: Math.min(20, item.qty + delta) } : item
    )
    .filter((item) => item.qty > 0);
}

export function removeBagItem(items: BagItem[], key: string): BagItem[] {
  return items.filter((item) => item.key !== key);
}

export function getBagSummary(items: BagItem[]): BagSummary {
  return items.reduce<BagSummary>(
    (acc, item) => {
      const unit = calculateLineUnitPrice(item.editionId, item.formatId);
      acc.totalBoxes += item.qty;
      acc.totalSticks += unit.sticks * item.qty;
      acc.totalIDR += unit.idr * item.qty;
      acc.totalUSD += unit.usd * item.qty;
      return acc;
    },
    { totalSticks: 0, totalBoxes: 0, totalIDR: 0, totalUSD: 0 }
  );
}

export function formatIDR(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function isValidContact(contact: string): boolean {
  const trimmed = contact.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^\+?[\d\s()-]{8,20}$/;
  return emailRegex.test(trimmed) || phoneRegex.test(trimmed);
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidContact(input.contact)) {
    errors.contact = 'Enter a valid email address or WhatsApp phone number.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Please share a brief note about your preferred quantity or tasting date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateDrawerCheckout(
  recipientName: string,
  recipientContact: string
): CheckoutValidationResult {
  const errors: CheckoutValidationResult['errors'] = {};
  if (recipientName.trim().length < 2) {
    errors.recipientName = 'Enter your name for the allocation ledger.';
  }
  if (!isValidContact(recipientContact)) {
    errors.recipientContact = 'Enter a valid email or WhatsApp number.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateAllocationCode(seedText: string): string {
  let hash = 1869;
  for (let i = 0; i < seedText.length; i++) {
    hash = (hash * 31 + seedText.charCodeAt(i)) % 9000;
  }
  const codeNum = 1000 + Math.abs(hash);
  return `WTD-${codeNum}`;
}
