import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#172B3A] text-[#E8DDC8] p-8 text-center ${className}`}
      >
        <div className="w-12 h-12 border border-[#B69A63]/40 flex items-center justify-center mb-4">
          <Scissors className="w-5 h-5 text-[#B69A63]" strokeWidth={1.5} />
        </div>
        <p className="font-serif text-lg tracking-wide text-[#F7F5EF]">
          {fallbackTitle || alt}
        </p>
        <p className="text-xs text-[#E8DDC8]/70 mt-1.5">
          Photograph path configurable in businessConfig.ts
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
