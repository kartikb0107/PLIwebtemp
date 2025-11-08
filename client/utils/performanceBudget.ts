// Performance Budget Configuration
export const PERFORMANCE_BUDGET = {
  // Core Web Vitals thresholds (in milliseconds)
  LCP_THRESHOLD: 2500, // Largest Contentful Paint
  FID_THRESHOLD: 100,  // First Input Delay
  CLS_THRESHOLD: 0.1,  // Cumulative Layout Shift
  
  // Loading performance
  TTFB_THRESHOLD: 600, // Time to First Byte
  FCP_THRESHOLD: 1800, // First Contentful Paint
  
  // Bundle size limits (in KB)
  INITIAL_BUNDLE_SIZE: 244, // 244KB initial bundle
  CHUNK_SIZE_LIMIT: 500,    // 500KB per chunk
  
  // Resource limits
  IMAGE_SIZE_LIMIT: 500,    // 500KB per image
  FONT_SIZE_LIMIT: 100,     // 100KB per font
  
  // Network timing
  DNS_LOOKUP_MAX: 50,       // 50ms for DNS lookup
  TCP_CONNECTION_MAX: 100,  // 100ms for TCP connection
  
  // Memory limits (in MB)
  MEMORY_LIMIT: 50,         // 50MB heap size warning
};

// Performance monitoring utilities
export const checkPerformanceBudget = (metrics: any) => {
  const warnings: string[] = [];
  
  if (metrics.lcp > PERFORMANCE_BUDGET.LCP_THRESHOLD) {
    warnings.push(`LCP (${metrics.lcp}ms) exceeds budget (${PERFORMANCE_BUDGET.LCP_THRESHOLD}ms)`);
  }
  
  if (metrics.fid > PERFORMANCE_BUDGET.FID_THRESHOLD) {
    warnings.push(`FID (${metrics.fid}ms) exceeds budget (${PERFORMANCE_BUDGET.FID_THRESHOLD}ms)`);
  }
  
  if (metrics.cls > PERFORMANCE_BUDGET.CLS_THRESHOLD) {
    warnings.push(`CLS (${metrics.cls}) exceeds budget (${PERFORMANCE_BUDGET.CLS_THRESHOLD})`);
  }
  
  return warnings;
};

// Resource hints for critical resources
export const CRITICAL_RESOURCES = [
  { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap', as: 'style' },
  // Add more critical resources as needed
];
