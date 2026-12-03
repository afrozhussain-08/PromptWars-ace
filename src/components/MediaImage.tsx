import { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function MediaImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50/60 text-slate-600 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-8 h-8 text-blue-700/70 mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-700 text-center">
          {fallbackTitle}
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
