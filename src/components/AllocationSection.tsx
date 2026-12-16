import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { EditionId } from '../data/catalog';
import {
  generateAllocationCode,
  validateInquiryForm,
  type InquiryFormInput,
} from '../utils/allocation';

interface AllocationSectionProps {
  prefilledEdition?: EditionId | 'private-tasting';
}

export function AllocationSection({ prefilledEdition = 'special' }: AllocationSectionProps) {
  const [form, setForm] = useState<InquiryFormInput>({
    fullName: '',
    contact: '',
    edition: prefilledEdition,
    pairing: 'wine',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, edition: prefilledEdition }));
  }, [prefilledEdition]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateInquiryForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const code = generateAllocationCode(`${form.fullName}:${form.contact}:${form.edition}`);
    setConfirmedCode(code);
  };

  const handleReset = () => {
    setConfirmedCode(null);
    setErrors({});
    setForm({
      fullName: '',
      contact: '',
      edition: prefilledEdition,
      pairing: 'wine',
      message: '',
    });
  };

  return (
    <section
      id="allocation"
      className="scroll-mt-16 border-b border-[#F4EFE6]/10 bg-[#110F0D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Home Production Notes & Provenance Details */}
          <div className="lg:col-span-5">
            <p className="text-xs text-[#DFBA7A]">Private Allocation · Direct from Medan</p>
            <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-[#F4EFE6] sm:text-4xl lg:text-5xl">
              Request a Micro-Batch Allocation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D8D0C5]">
              Because Warisan Tanah Deli is rolled by hand in our intimate Medan home workshop,
              every Special and Signature release is allocated in small numbered batches. Leave
              your details to reserve upcoming stock or arrange a private provenance tasting.
            </p>

            <dl className="mt-8 divide-y divide-[#F4EFE6]/10 border-y border-[#F4EFE6]/10 text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="text-xs text-[#A3998C]">Production Method</dt>
                <dd className="text-right text-xs text-[#F4EFE6]">Small-Batch Home Production</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="text-xs text-[#A3998C]">Leaf Authorization</dt>
                <dd className="text-right text-xs text-[#F4EFE6]">PTPN · Walikota Medan</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="text-xs text-[#A3998C]">Cultural Patronage</dt>
                <dd className="text-right text-xs text-[#F4EFE6]">Sultan Deli · Istana Maimun</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="text-xs text-[#A3998C]">Dispatch</dt>
                <dd className="text-right text-xs text-[#F4EFE6]">
                  Humidified Travel Pack · Domestic & Export
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Validated Private Inquiry Form */}
          <div className="rounded-sm border border-[#F4EFE6]/12 bg-[#161310] p-6 sm:p-8 lg:col-span-7">
            {confirmedCode ? (
              <div className="py-6" role="status" aria-live="polite">
                <div className="flex items-center gap-3 text-[#DFBA7A]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <p className="font-mono text-sm tabular-nums">
                    Allocation Request #{confirmedCode} Confirmed
                  </p>
                </div>
                <h3 className="mt-4 font-display text-3xl font-medium text-[#F4EFE6]">
                  Thank you, {form.fullName}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D8D0C5]">
                  Your request for{' '}
                  <span className="text-[#F4EFE6]">
                    {form.edition === 'special'
                      ? 'Special Edition'
                      : form.edition === 'signature'
                      ? 'Signature Edition'
                      : form.edition === 'leaf'
                      ? 'Daun Tembakau Asli Deli Provenance'
                      : 'Private Medan Tasting'}
                  </span>{' '}
                  has been recorded in the Elbunno Patron ledger. Our workshop will follow up via{' '}
                  <span className="font-mono text-[#DFBA7A]">{form.contact}</span> with current
                  batch availability.
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#F4EFE6]/20 px-5 py-2.5 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#C89B54] hover:text-[#DFBA7A] whitespace-nowrap"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium text-[#B8AEA1]"
                    >
                      Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g. Raka Pratama"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'inquiry-name-error' : undefined}
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-[#F4EFE6]/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#6E655A] focus:border-[#C89B54] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p id="inquiry-name-error" role="alert" className="mt-1.5 text-xs text-[#E58A73]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-xs font-medium text-[#B8AEA1]"
                    >
                      Email or WhatsApp Number
                    </label>
                    <input
                      id="inquiry-contact"
                      name="contact"
                      type="text"
                      value={form.contact}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, contact: e.target.value }));
                        if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                      }}
                      placeholder="name@domain.com or +62 812..."
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'inquiry-contact-error' : undefined}
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-[#F4EFE6]/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#6E655A] focus:border-[#C89B54] focus:outline-none"
                    />
                    {errors.contact && (
                      <p
                        id="inquiry-contact-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#E58A73]"
                      >
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-edition"
                      className="block text-xs font-medium text-[#B8AEA1]"
                    >
                      Edition Interest
                    </label>
                    <select
                      id="inquiry-edition"
                      name="edition"
                      value={form.edition}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          edition: e.target.value as InquiryFormInput['edition'],
                        }))
                      }
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-[#F4EFE6]/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C89B54] focus:outline-none"
                    >
                      <option value="special">Special Edition (Flagship Reserve)</option>
                      <option value="signature">Signature Edition (House Blend)</option>
                      <option value="leaf">Daun Tembakau Asli Deli Provenance</option>
                      <option value="private-tasting">Private Medan Tasting Session</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-pairing"
                      className="block text-xs font-medium text-[#B8AEA1]"
                    >
                      Preferred Pairing Ritual
                    </label>
                    <select
                      id="inquiry-pairing"
                      name="pairing"
                      value={form.pairing}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          pairing: e.target.value as InquiryFormInput['pairing'],
                        }))
                      }
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-[#F4EFE6]/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#C89B54] focus:outline-none"
                    >
                      <option value="wine">Aged Red Wine</option>
                      <option value="coffee">Sumatra Single-Origin Coffee</option>
                      <option value="both">Both Wine & Coffee</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-medium text-[#B8AEA1]"
                  >
                    Allocation Notes
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share your desired box count, destination city, or tasting questions..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                    className="mt-2 w-full rounded-sm border border-[#F4EFE6]/15 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#6E655A] focus:border-[#C89B54] focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="inquiry-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#E58A73]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#A3998C]">
                    For legal-age collectors (21+) only. Hand-rolled to order in Medan.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#C89B54] px-6 py-3 text-sm font-semibold text-[#0B0A09] transition-colors hover:bg-[#DFBA7A] whitespace-nowrap shrink-0"
                  >
                    Submit Allocation Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
