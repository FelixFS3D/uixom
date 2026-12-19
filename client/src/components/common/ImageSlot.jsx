import { useState } from 'react';
import { LogoLetter } from './Logo';

// Shows the image at a fixed ratio; falls back to a quiet placeholder until the file is uploaded.
const ImageSlot = ({ src, alt, ratio = 'aspect-[16/7]', label, className = '', imgClassName = 'object-cover' }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-ink/[0.04] ${ratio} ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full ${imgClassName}`}
        />
      )}
      {failed && (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-ink/20 text-center"
        >
          <LogoLetter letter="X" className="h-12 w-12 text-ink opacity-[0.15]" />
          <span className="eyebrow text-ink/40">{label || 'Image coming soon'}</span>
        </div>
      )}
    </div>
  );
};

export default ImageSlot;
