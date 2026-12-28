import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#EFF2ED]',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={containerClassName}>
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFF2ED] to-[#DFE4DC] p-6 text-center text-[#4C5D55]">
          <Utensils className="mb-2 h-7 w-7 opacity-60" strokeWidth={1.5} aria-hidden="true" />
          <span className="text-sm font-medium">{fallbackLabel || alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      )}
    </div>
  );
}
