import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SpiceImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SpiceImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: SpiceImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-surface-container-low via-surface-container to-primary-container/40 flex flex-col items-center justify-center p-6 text-center gap-3"
      >
        <span className="w-12 h-12 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-primary">
          <Leaf className="w-6 h-6" aria-hidden="true" />
        </span>
        <span className="font-headline text-sm text-on-surface-variant max-w-[24ch] text-balance">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
