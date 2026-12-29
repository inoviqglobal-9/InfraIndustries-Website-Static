import { useState } from 'react';
import { companyConfig } from '../../config/company';

export default function ImageWithFallback(props) {
  return <ImageLoader key={props.src} {...props} />;
}

function ImageLoader({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  skeletonTone = 'dark',
  priority = false,
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const fallback = companyConfig.fallbackImage;

  const activeSrc = error ? fallback : src;

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            skeletonTone === 'light'
              ? 'skeleton-shimmer-light'
              : 'skeleton-shimmer'
          }`}
        />
      )}

      <img
        src={activeSrc}
        alt={alt}
        loading={priority ? 'eager' : loading}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        onError={() => {
          console.error('Image failed to load:', activeSrc);

          if (!error) {
            setError(true);
          } else {
            setLoaded(true);
          }
        }}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}