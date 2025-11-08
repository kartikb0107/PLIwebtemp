import React from 'react';
import CubeAnimation from './CubeAnimation';

interface TechLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  text?: string;
  className?: string;
  variant?: 'default' | 'overlay' | 'inline';
}

export default function TechLoader({ 
  size = 'md', 
  showText = true, 
  text = 'Processing...', 
  className = '',
  variant = 'default' 
}: TechLoaderProps) {
  
  const containerClasses = {
    default: 'flex flex-col items-center justify-center p-8',
    overlay: 'fixed inset-0 bg-black/20 backdrop-blur-sm flex flex-col items-center justify-center z-50',
    inline: 'flex items-center space-x-3'
  };

  const textClasses = {
    default: 'mt-6 text-brand-600 font-medium animate-pulse',
    overlay: 'mt-6 text-white font-medium animate-pulse',
    inline: 'text-brand-600 font-medium animate-pulse'
  };

  return (
    <div className={`${containerClasses[variant]} ${className}`}>
      <div className="relative">
        <CubeAnimation size={size} className="animate-float" />
        
        {/* Tech rings around the cube */}
        <div className="absolute inset-0 rounded-full border-2 border-brand-200 animate-spin-slow opacity-30"></div>
        <div className="absolute inset-2 rounded-full border border-cyber-300 animate-spin-slow opacity-40" style={{ animationDirection: 'reverse', animationDuration: '6s' }}></div>
        
        {/* Pulsing glow effect */}
        <div className="absolute inset-0 rounded-full bg-brand-400/20 animate-pulse blur-sm"></div>
      </div>
      
      {showText && variant !== 'inline' && (
        <div className={textClasses[variant]}>
          {text}
          <span className="inline-block animate-pulse">
            <span className="animate-delay-100">.</span>
            <span className="animate-delay-200">.</span>
            <span className="animate-delay-300">.</span>
          </span>
        </div>
      )}
      
      {showText && variant === 'inline' && (
        <span className={textClasses[variant]}>{text}</span>
      )}
    </div>
  );
}
