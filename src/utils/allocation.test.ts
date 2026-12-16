import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addBagItem,
  calculateLineUnitPrice,
  formatIDR,
  formatUSD,
  generateAllocationCode,
  getBagSummary,
  getItemKey,
  removeBagItem,
  updateBagItemQty,
  validateDrawerCheckout,
  validateInquiryForm,
} from './allocation';

test('calculateLineUnitPrice computes deterministic IDR and USD prices', () => {
  const specialSampler = calculateLineUnitPrice('special', 'sampler');
  assert.equal(specialSampler.sticks, 3);
  assert.equal(specialSampler.idr, 485000);
  assert.equal(specialSampler.usd, 32);

  const signatureCollector = calculateLineUnitPrice('signature', 'collector');
  assert.equal(signatureCollector.sticks, 10);
  assert.equal(signatureCollector.idr, 1070000);
  assert.equal(signatureCollector.usd, 71);
});

test('bag operations add, increment, decrement, remove, and summarize cleanly', () => {
  let bag = addBagItem([], 'special', 'sampler');
  assert.equal(bag.length, 1);
  assert.equal(bag[0].qty, 1);

  bag = addBagItem(bag, 'special', 'sampler');
  assert.equal(bag.length, 1);
  assert.equal(bag[0].qty, 2);

  bag = addBagItem(bag, 'signature', 'collector');
  assert.equal(bag.length, 2);

  const summary = getBagSummary(bag);
  assert.equal(summary.totalBoxes, 3);
  assert.equal(summary.totalSticks, 16);
  assert.equal(summary.totalIDR, 485000 * 2 + 1070000);
  assert.equal(summary.totalUSD, 32 * 2 + 71);

  const sigKey = getItemKey('signature', 'collector');
  bag = updateBagItemQty(bag, sigKey, -1);
  assert.equal(bag.length, 1);

  bag = removeBagItem(bag, getItemKey('special', 'sampler'));
  assert.equal(bag.length, 0);
});

test('validateInquiryForm rejects empty or invalid submissions and accepts valid input', () => {
  const emptyResult = validateInquiryForm({
    fullName: '',
    contact: 'invalid',
    edition: 'special',
    pairing: 'wine',
    message: 'short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.contact);
  assert.ok(emptyResult.errors.message);

  const validEmail = validateInquiryForm({
    fullName: 'Raka Pratama',
    contact: 'raka@delicollector.id',
    edition: 'special',
    pairing: 'wine',
    message: 'Interested in reserving one Collector Case from the next Medan batch.',
  });
  assert.equal(validEmail.valid, true);
  assert.deepEqual(validEmail.errors, {});

  const validWhatsApp = validateInquiryForm({
    fullName: 'Budi Santoso',
    contact: '+62 812-6000-4411',
    edition: 'signature',
    pairing: 'coffee',
    message: 'Would like to order two samplers for a Sumatra coffee tasting session.',
  });
  assert.equal(validWhatsApp.valid, true);
});

test('validateDrawerCheckout validates recipient fields', () => {
  const invalid = validateDrawerCheckout('A', '123');
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.recipientName);
  assert.ok(invalid.errors.recipientContact);

  const valid = validateDrawerCheckout('Elbunno Guest', '+62 811 2233 4455');
  assert.equal(valid.valid, true);
});

test('formatting and allocation reference code generation are deterministic', () => {
  assert.equal(formatUSD(1280), '$1,280');
  assert.ok(formatIDR(485000).startsWith('Rp '));
  const codeA = generateAllocationCode('Raka Pratama:special');
  const codeB = generateAllocationCode('Raka Pratama:special');
  assert.equal(codeA, codeB);
  assert.match(codeA, /^WTD-\d{4}$/);
});
