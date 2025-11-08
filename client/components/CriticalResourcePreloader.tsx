import { useEffect } from 'react';

// Critical resource preloader to improve FCP and LCP metrics
export default function CriticalResourcePreloader() {
  useEffect(() => {
    // Preload critical images that will be displayed above the fold
    const preloadCriticalImages = () => {
      const criticalImages = [
        // Add hero background or main images here
        '/hero-background.webp',
        '/logo-optimized.webp'
      ];

      criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        link.setAttribute('fetchpriority', 'high');
        document.head.appendChild(link);
      });
    };

    // Preload critical scripts
    const preloadCriticalScripts = () => {
      const criticalScripts = [
        '/client/components/AnimatedNetworkCanvas.tsx',
        '/client/components/Header.tsx'
      ];

      criticalScripts.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'modulepreload';
        link.href = src;
        document.head.appendChild(link);
      });
    };

    // Warm up critical API endpoints
    const warmupAPIs = () => {
      // Prefetch critical API calls
      fetch('/api/ping', { 
        method: 'GET',
        priority: 'low' 
      }).catch(() => {
        // Silent fail for prefetch
      });
    };

    // Execute optimizations
    preloadCriticalImages();
    preloadCriticalScripts();
    warmupAPIs();

    // Optimize rendering
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        // Preload non-critical resources during idle time
        const nonCriticalImages = document.querySelectorAll('img[loading="lazy"]');
        nonCriticalImages.forEach((img: Element) => {
          const imageElement = img as HTMLImageElement;
          if (imageElement.dataset.src) {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.as = 'image';
            link.href = imageElement.dataset.src;
            document.head.appendChild(link);
          }
        });
      });
    }
  }, []);

  return null; // This component doesn't render anything
}
