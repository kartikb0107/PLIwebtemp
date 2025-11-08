import React from 'react';
import CubeAnimation from './CubeAnimation';

interface TechDecorationProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  opacity?: number;
}

export default function TechDecoration({ 
  position = 'top-right', 
  size = 'sm', 
  className = '',
  opacity = 0.6
}: TechDecorationProps) {
  
  const positionClasses = {
    'top-left': 'absolute top-4 left-4',
    'top-right': 'absolute top-4 right-4',
    'bottom-left': 'absolute bottom-4 left-4',
    'bottom-right': 'absolute bottom-4 right-4',
    'center': 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'
  };

  return (
    <div 
      className={`${positionClasses[position]} pointer-events-none z-10 ${className}`}
      style={{ opacity }}
    >
      <div className="relative">
        <CubeAnimation size={size} />
        
        {/* Subtle connecting lines */}
        <div className="absolute top-0 left-0 w-8 h-px bg-gradient-to-r from-brand-400 to-transparent animate-data-stream"></div>
        <div className="absolute top-0 right-0 w-px h-8 bg-gradient-to-b from-cyber-400 to-transparent animate-data-stream" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-0 right-0 w-8 h-px bg-gradient-to-l from-brand-400 to-transparent animate-data-stream" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 left-0 w-px h-8 bg-gradient-to-t from-cyber-400 to-transparent animate-data-stream" style={{ animationDelay: '1.5s' }}></div>
      </div>
    </div>
  );
}
