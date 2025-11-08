// Performance optimizer to reduce Total Blocking Time
export const optimizeMainThread = () => {
  // Break up long tasks using scheduler API or setTimeout
  const yieldToMain = () => {
    return new Promise(resolve => {
      if ('scheduler' in window && 'postTask' in (window as any).scheduler) {
        (window as any).scheduler.postTask(resolve, { priority: 'user-blocking' });
      } else {
        setTimeout(resolve, 0);
      }
    });
  };

  // Chunk heavy operations to prevent blocking
  const processInChunks = async <T>(
    items: T[],
    processor: (item: T) => void,
    chunkSize: number = 5
  ) => {
    for (let i = 0; i < items.length; i += chunkSize) {
      const chunk = items.slice(i, i + chunkSize);
      chunk.forEach(processor);
      
      // Yield to main thread after each chunk
      if (i + chunkSize < items.length) {
        await yieldToMain();
      }
    }
  };

  // Defer non-critical operations
  const deferNonCritical = (callback: () => void) => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(callback, { timeout: 1000 });
    } else {
      setTimeout(callback, 100);
    }
  };

  // Optimize image loading to prevent main thread blocking
  const optimizeImageLoading = () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            // Use decode() to prevent main thread blocking
            if ('decode' in img) {
              img.decode().then(() => {
                img.style.opacity = '1';
              }).catch(() => {
                // Fallback for decode errors
                img.style.opacity = '1';
              });
            }
            imageObserver.unobserve(img);
          }
        });
      },
      { rootMargin: '50px' }
    );

    images.forEach(img => imageObserver.observe(img));
  };

  // Break up CSS paint operations
  const optimizePaint = () => {
    // Use CSS containment to isolate paint operations
    const heavyElements = document.querySelectorAll('[data-heavy-paint]');
    heavyElements.forEach(element => {
      (element as HTMLElement).style.contain = 'layout style paint';
    });
  };

  return {
    yieldToMain,
    processInChunks,
    deferNonCritical,
    optimizeImageLoading,
    optimizePaint
  };
};

// Auto-apply optimizations
export const autoOptimize = () => {
  const optimizer = optimizeMainThread();
  
  // Apply optimizations when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      optimizer.optimizeImageLoading();
      optimizer.optimizePaint();
    });
  } else {
    optimizer.optimizeImageLoading();
    optimizer.optimizePaint();
  }
  
  return optimizer;
};
