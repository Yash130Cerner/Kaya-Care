import { useState } from 'react';
import type { ImageRef } from '@/types/content';

/**
 * Displays a real photo from /public/images when present.
 * Until then, it renders an elegant warm placeholder labelled with the
 * intended subject — so the layout always looks intentional, never broken.
 *
 * To use a real image: drop a file at the path in siteContent.json
 * (e.g. /public/images/hero-treatment-room.jpg). It appears automatically.
 */
export function ImageFrame({
  image,
  className = '',
  rounded = 'rounded-card',
  priority = false,
}: {
  image: ImageRef;
  className?: string;
  rounded?: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-stone ${rounded} ${className}`}>
      {/* Warm placeholder — gradient mesh + subtle ring */}
      <div
        aria-hidden={loaded ? 'true' : undefined}
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 20% 15%, #EDE4D6 0%, #E3D7C6 38%, #D9CBB6 70%, #CBB79F 100%)',
        }}
      >
        <div className="absolute inset-0 ring-1 ring-inset ring-forest/10" />
        {!loaded && !priority && (
          <div className="absolute inset-0 flex items-end p-5">
            <span className="text-[0.7rem] uppercase tracking-eyebrow text-forest/45">
              {image.placeholderLabel}
            </span>
          </div>
        )}
      </div>

      {/* Real photo (fades in if/when the file exists) */}
      {!failed && (
        <img
          src={image.src}
          alt={image.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`relative h-full w-full object-cover transition-opacity duration-700 ease-calm ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
