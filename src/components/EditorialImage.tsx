import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  vignette?: 'none' | 'subtle' | 'editorial';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Warisan Tanah Deli',
  loading = 'lazy',
  vignette = 'none',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#191511] via-[#120F0D] to-[#0B0A09] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#C89B54]/70"
        >
          <path
            d="M20 5C12 11 9 20 11 31C16 33 24 33 29 31C31 20 28 11 20 5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M20 6V34" stroke="currentColor" strokeWidth="1.2" />
          <path d="M20 15L14 20M20 21L26 26" stroke="currentColor" strokeWidth="1" />
        </svg>
        <p className="font-display text-lg text-[#F4EFE6]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#B8AEA1]">Tanah Deli · North Sumatra</p>
      </div>
    );
  }

  if (vignette === 'none') {
    return (
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0B0A09]">
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            vignette === 'editorial'
              ? 'radial-gradient(ellipse at center, rgba(11,10,9,0) 48%, rgba(11,10,9,0.52) 100%), linear-gradient(180deg, rgba(11,10,9,0.18) 0%, rgba(11,10,9,0) 22%, rgba(11,10,9,0) 76%, rgba(11,10,9,0.55) 100%)'
              : 'radial-gradient(ellipse at center, rgba(11,10,9,0) 58%, rgba(11,10,9,0.34) 100%)',
        }}
      />
    </div>
  );
}
