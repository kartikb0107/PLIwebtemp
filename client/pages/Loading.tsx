import React from 'react';
import TechLoader from '@/components/TechLoader';
import CubeAnimation from '@/components/CubeAnimation';

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-enterprise-50 via-white to-brand-50 flex items-center justify-center relative overflow-hidden">
      {/* Background Tech Elements */}
      <div className="absolute inset-0 bg-circuit-pattern opacity-5"></div>
      <div className="absolute top-20 left-20 animate-float opacity-20" style={{ animationDuration: '8s' }}>
        <CubeAnimation size="lg" />
      </div>
      <div className="absolute bottom-20 right-20 animate-float opacity-15" style={{ animationDuration: '6s', animationDelay: '2s' }}>
        <CubeAnimation size="md" />
      </div>
      <div className="absolute top-1/3 right-1/4 animate-float opacity-10" style={{ animationDuration: '10s', animationDelay: '4s' }}>
        <CubeAnimation size="sm" />
      </div>
      
      {/* Main Loading Content */}
      <div className="text-center z-10">
        <div className="mb-8">
          <CubeAnimation size="lg" className="mx-auto animate-float" />
        </div>
        
        <h1 className="text-4xl font-bold text-enterprise-800 mb-4 animate-fade-in-up">
          PORTLINKS INDIA
        </h1>
        
        <p className="text-lg text-enterprise-600 mb-8 animate-fade-in-up animate-delay-200">
          AI Maritime Solutions Loading...
        </p>
        
        <div className="flex items-center justify-center space-x-2 animate-fade-in-up animate-delay-400">
          <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-cyber-500 rounded-full animate-pulse animate-delay-100"></div>
          <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse animate-delay-200"></div>
        </div>
      </div>
      
      {/* Corner Tech Decorations */}
      <div className="absolute top-4 left-4">
        <div className="flex items-center space-x-2 text-brand-600 text-sm opacity-60">
          <CubeAnimation size="sm" className="scale-75" />
          <span>Initializing Systems</span>
        </div>
      </div>

      <div className="absolute bottom-4 right-4">
        <div className="flex items-center space-x-2 text-cyber-600 text-sm opacity-60">
          <span>Loading Components</span>
          <CubeAnimation size="sm" className="scale-75" />
        </div>
      </div>

      {/* Hidden contact section for help button */}
      <div id="contact" className="hidden" data-contact></div>
    </div>
  );
}
