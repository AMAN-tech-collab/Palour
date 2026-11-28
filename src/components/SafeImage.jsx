import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'AVERO Beauty',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F8F3EE] via-[#E8D8C8] to-[#EBCFCC] text-[#302522] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#C5A46D] mb-2" aria-hidden="true" />
        <span className="font-serif text-lg tracking-wide text-[#302522]">{fallbackTitle}</span>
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
