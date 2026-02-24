/**
 * ImageWithFallback - Displays image with fallback on error, lazy loading
 */
import { useState, useEffect } from 'react';

const PLACEHOLDER = '/images/placeholder-poster.svg';

const ImageWithFallback = ({
  src,
  alt = '',
  fallback = PLACEHOLDER,
  className = '',
  loading = 'lazy',
  ...props
}) => {
  const getInitialSrc = () => (src && (src.startsWith('http') || src.startsWith('/') || src.startsWith('data'))) ? src : fallback;
  const [imgSrc, setImgSrc] = useState(getInitialSrc);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const newSrc = getInitialSrc();
    setImgSrc(newSrc);
    setLoaded(false);
  }, [src]);

  const handleError = () => {
    setImgSrc(fallback);
  };

  const handleLoad = () => {
    setLoaded(true);
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={`${className} ${!loaded ? 'opacity-70' : ''}`}
      loading={loading}
      onError={handleError}
      onLoad={handleLoad}
      decoding="async"
      {...props}
    />
  );
};

export default ImageWithFallback;
export { PLACEHOLDER };
