import React, {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  loading = 'lazy',
  fallbackTitle = 'Hellen Passos',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F5EFE6] to-[#EDE3D5] text-[#2C2621]/80 p-6 text-center ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-7 h-7 text-[#9A744F]/70" strokeWidth={1.5} />
        <span className="font-display text-base font-medium text-[#2C2621]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
