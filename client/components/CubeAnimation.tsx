import React from 'react';

interface CubeAnimationProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function CubeAnimation({ size = 'md', className = '' }: CubeAnimationProps) {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24', 
    lg: 'w-32 h-32'
  };

  const cubeColors = [
    { primary: '#0ea5e9', light: '#38bdf8', shadow: '#0284c7' }, // brand
    { primary: '#06b6d4', light: '#22d3ee', shadow: '#0891b2' }, // cyber
    { primary: '#1e40af', light: '#3b82f6', shadow: '#1d4ed8' }, // tech blue
    { primary: '#0ea5e9', light: '#7dd3fc', shadow: '#0369a1' }, // brand light
    { primary: '#06b6d4', light: '#67e8f9', shadow: '#0e7490' }, // cyber light
    { primary: '#1e293b', light: '#475569', shadow: '#0f172a' }  // enterprise
  ];

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      <style>{`
        .cubes-container {
          position: absolute;
          top: 50%;
          left: 50%;
          transform-style: preserve-3d;
        }

        .cubes-loop {
          transform: rotateX(-35deg) rotateY(-45deg) translateZ(1.5625em);
        }

        @keyframes tech-scale {
          to {
            transform: scale3d(0.2, 0.2, 0.2);
          }
        }

        .cube-item {
          margin: -1.5625em;
          width: 3.125em;
          height: 3.125em;
          transform-origin: 50% 50% -1.5625em;
          box-shadow: 0 0 0.125em currentColor, 
                      0 0 0.5em currentColor,
                      0 0 1em rgba(14, 165, 233, 0.3);
          background: currentColor;
          animation: tech-scale 0.6s cubic-bezier(0.45, 0.03, 0.51, 0.95) infinite alternate;
          position: relative;
          border-radius: 2px;
        }

        .cube-item:before,
        .cube-item:after {
          position: absolute;
          width: inherit;
          height: inherit;
          transform-origin: 0 100%;
          box-shadow: inherit;
          background: currentColor;
          content: "";
          border-radius: inherit;
        }

        .cube-item:before {
          bottom: 100%;
          transform: rotateX(90deg);
        }

        .cube-item:after {
          left: 100%;
          transform: rotateY(90deg);
        }

        .cube-item:nth-child(1) {
          margin-top: 6.25em;
          color: ${cubeColors[0].primary};
          animation-delay: -1.2s;
        }

        .cube-item:nth-child(1):before {
          color: ${cubeColors[0].light};
        }

        .cube-item:nth-child(1):after {
          color: ${cubeColors[0].shadow};
        }

        .cube-item:nth-child(2) {
          margin-top: 3.125em;
          color: ${cubeColors[1].primary};
          animation-delay: -1s;
        }

        .cube-item:nth-child(2):before {
          color: ${cubeColors[1].light};
        }

        .cube-item:nth-child(2):after {
          color: ${cubeColors[1].shadow};
        }

        .cube-item:nth-child(3) {
          margin-top: 0em;
          color: ${cubeColors[2].primary};
          animation-delay: -0.8s;
        }

        .cube-item:nth-child(3):before {
          color: ${cubeColors[2].light};
        }

        .cube-item:nth-child(3):after {
          color: ${cubeColors[2].shadow};
        }

        .cube-item:nth-child(4) {
          margin-top: -3.125em;
          color: ${cubeColors[3].primary};
          animation-delay: -0.6s;
        }

        .cube-item:nth-child(4):before {
          color: ${cubeColors[3].light};
        }

        .cube-item:nth-child(4):after {
          color: ${cubeColors[3].shadow};
        }

        .cube-item:nth-child(5) {
          margin-top: -6.25em;
          color: ${cubeColors[4].primary};
          animation-delay: -0.4s;
        }

        .cube-item:nth-child(5):before {
          color: ${cubeColors[4].light};
        }

        .cube-item:nth-child(5):after {
          color: ${cubeColors[4].shadow};
        }

        .cube-item:nth-child(6) {
          margin-top: -9.375em;
          color: ${cubeColors[5].primary};
          animation-delay: -0.2s;
        }

        .cube-item:nth-child(6):before {
          color: ${cubeColors[5].light};
        }

        .cube-item:nth-child(6):after {
          color: ${cubeColors[5].shadow};
        }
      `}</style>
      
      <div className="cubes-container cubes-loop">
        <div className="cube-item cubes-container"></div>
        <div className="cube-item cubes-container"></div>
        <div className="cube-item cubes-container"></div>
        <div className="cube-item cubes-container"></div>
        <div className="cube-item cubes-container"></div>
        <div className="cube-item cubes-container"></div>
      </div>
    </div>
  );
}
