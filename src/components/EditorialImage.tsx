import { useState } from 'react';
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
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  radiusClass = 'rounded-[16px]',
  objectPositionClass = 'object-[center_20%]',
  priority = false,
  captionAlign = 'left',
  zoomOnHover = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden border border-[#E4E0D8] bg-[#F3EFEA] shadow-sm ${radiusClass} ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${objectPositionClass} ${
              zoomOnHover
                ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                : ''
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F3EFEA] to-[#E4E0D8] p-6 text-center text-[#52525B]">
            <ImageOff className="h-6 w-6 text-[#7A1C24]" aria-hidden="true" />
            <p className="max-w-xs font-serif text-sm italic text-[#1A1A1A]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`mt-4 font-sans text-[14px] italic leading-relaxed text-[#52525B] ${
            captionAlign === 'center' ? 'text-center' : 'text-left'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
