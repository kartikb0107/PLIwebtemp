import { useState } from 'react';

interface OptimizedLogoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function OptimizedLogo({ 
  src, 
  alt, 
  width = 40, 
  height = 40, 
  className = '' 
}: OptimizedLogoProps) {
  const [hasError, setHasError] = useState(false);

  // Optimize the logo URL based on actual display size
  const getOptimizedLogoSrc = () => {
    if (src.includes('builder.io') || src.includes('cdn.builder.io')) {
      const url = new URL(src);
      // Use exact dimensions for logos to avoid waste
      url.searchParams.set('width', width.toString());
      url.searchParams.set('height', height.toString());
      url.searchParams.set('format', 'webp');
      url.searchParams.set('quality', '85'); // Higher quality for logos
      url.searchParams.set('fit', 'contain'); // Maintain aspect ratio
      return url.toString();
    }
    
    if (src.includes('unsplash.com')) {
      // For Unsplash images used as logos
      return `${src}&auto=format&fit=contain&w=${width}&h=${height}&q=85&fm=webp`;
    }
    
    return src;
  };

  const optimizedSrc = getOptimizedLogoSrc();

  const handleError = () => {
    setHasError(true);
  };

  if (hasError) {
    // Fallback to SVG placeholder
    return (
      <div 
        className={`bg-brand-500 text-white flex items-center justify-center rounded ${className}`}
        style={{ width: `${width}px`, height: `${height}px` }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      </div>
    );
  }

  return (
    <img
      src={optimizedSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={handleError}
      loading="eager" // Logos should load immediately
      decoding="sync"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        objectFit: 'contain'
      }}
    />
  );
}
