interface LoadingSkeletonProps {
  className?: string;
  variant?: 'card' | 'text' | 'circle' | 'button';
  lines?: number;
}

export default function LoadingSkeleton({ 
  className = '', 
  variant = 'text', 
  lines = 1 
}: LoadingSkeletonProps) {
  
  if (variant === 'card') {
    return (
      <div className={`bg-white rounded-lg border border-gray-200 p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-gray-200 rounded-lg skeleton"></div>
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded skeleton mb-2"></div>
              <div className="h-3 bg-gray-200 rounded skeleton w-2/3"></div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded skeleton"></div>
            <div className="h-3 bg-gray-200 rounded skeleton w-4/5"></div>
            <div className="h-3 bg-gray-200 rounded skeleton w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'circle') {
    return (
      <div className={`w-12 h-12 bg-gray-200 rounded-full skeleton ${className}`}></div>
    );
  }

  if (variant === 'button') {
    return (
      <div className={`h-10 bg-gray-200 rounded-md skeleton ${className}`}></div>
    );
  }

  // Text variant (default)
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <div 
          key={index}
          className={`h-4 bg-gray-200 rounded skeleton ${
            index === lines - 1 ? 'w-3/4' : 'w-full'
          }`}
        ></div>
      ))}
    </div>
  );
}

// Example usage component for demonstration
export function LoadingDemo() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <h2 className="text-2xl font-bold text-enterprise-800 mb-6">Loading States Demo</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        <LoadingSkeleton variant="card" />
        <LoadingSkeleton variant="card" />
        <LoadingSkeleton variant="card" />
      </div>

      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <LoadingSkeleton variant="circle" />
          <LoadingSkeleton lines={2} className="flex-1" />
        </div>
        
        <LoadingSkeleton lines={3} />
        
        <div className="flex space-x-4">
          <LoadingSkeleton variant="button" className="w-32" />
          <LoadingSkeleton variant="button" className="w-24" />
        </div>
      </div>
    </div>
  );
}
