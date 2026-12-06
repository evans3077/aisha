import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  radiusClass?: string;
  objectPositionClass?: string;
  priority?: boolean;
  captionAlign?: 'left' | 'center';
  zoomOnHover?: boolean;
  curtainReveal?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  radiusClass = 'rounded-sm',
  objectPositionClass = 'object-[center_20%]',
  priority = false,
  captionAlign = 'left',
  zoomOnHover = false,
  curtainReveal = true,
}: EditorialImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(priority);

  useEffect(() => {
    setHasError(false);
    if (priority || imgRef.current?.complete) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, priority]);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden border border-[#E4E0D8] bg-[#F3EFEA] ${radiusClass} ${aspectClass}`}
      >
        {!hasError ? (
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            style={
              curtainReveal && !priority
                ? {
                    opacity: loaded ? 1 : 0,
                    transitionProperty: 'opacity, transform',
                    transitionDuration: '240ms',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }
                : undefined
            }
            className={`h-full w-full object-cover ${objectPositionClass} ${
              zoomOnHover
                ? 'transition-transform duration-700 ease-out group-hover:scale-105'
                : ''
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#F3EFEA] p-6 text-center text-[#52525B]">
            <ImageOff className="h-6 w-6 text-[#7A1C24]" aria-hidden="true" />
            <p className="max-w-xs font-serif text-sm italic text-[#1A1A1A]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`mt-3 font-sans text-[13px] italic leading-relaxed text-[#52525B] ${
            captionAlign === 'center' ? 'text-center' : 'text-left'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
