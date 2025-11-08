import { useEffect } from 'react';

interface PerformanceMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
}

export const usePerformanceMonitor = () => {
  useEffect(() => {
    // Only monitor in development mode
    if (process.env.NODE_ENV !== 'development') {
      return;
    }

    // Monitor Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'largest-contentful-paint') {
          console.debug('LCP:', entry.startTime);
        }
      });
    });

    // Observe only critical performance entry types
    try {
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      // Fallback for browsers that don't support all entry types
    }

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);
};

// Resource preloading utility
export const preloadResource = (href: string, as: string = 'script', crossorigin?: string) => {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.href = href;
  link.as = as;
  if (crossorigin) link.crossOrigin = crossorigin;
  document.head.appendChild(link);
};

// Critical resource preloading
export const preloadCriticalResources = () => {
  // Preload critical fonts
  preloadResource('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', 'style');
  
  // Preload critical images (add your critical images here)
  // preloadResource('/critical-hero-image.jpg', 'image');
};
