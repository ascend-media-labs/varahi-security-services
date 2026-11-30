import { useState } from 'react';
import { Shield } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export default function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'VARAHI SECURITY SERVICES',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-slate-900 text-white p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-lg bg-[#102FAD]/30 border border-[#D58A2B]/40 flex items-center justify-center mb-3">
          <Shield className="w-6 h-6 text-[#D58A2B]" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold tracking-tight text-white">
          {fallbackTitle}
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
