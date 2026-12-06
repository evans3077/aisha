import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EBE6DF] to-[#D6CEBE]/60 p-6 text-center text-[#57534E]">
            <ImageOff className="h-6 w-6 text-[#9A3412]" aria-hidden="true" />
            <p className="max-w-xs font-serif text-sm italic text-[#292524]">
              {alt}
            </p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 font-serif text-xs italic leading-relaxed text-[#57534E]">
        {caption}
      </figcaption>
    </figure>
  );
}
