import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  originX: number;
  originY: number;
  active: number;
  closest: Point[];
  circle: Circle;
}

interface Circle {
  pos: Point;
  radius: number;
  color: string;
  active: number;
  draw: () => void;
}

interface Target {
  x: number;
  y: number;
}

interface AnimatedNetworkCanvasProps {
  density?: 'low' | 'normal' | 'high';
}

export default function AnimatedNetworkCanvas({ density = 'normal' }: AnimatedNetworkCanvasProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();
  const pointsRef = useRef<Point[]>([]);
  const targetRef = useRef<Target>({ x: 0, y: 0 });
  const animateHeaderRef = useRef(true);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width: number, height: number;

    function initCanvas() {
      if (!canvas || !container || !ctx) return;
      
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      
      canvas.width = width;
      canvas.height = height;
      
      targetRef.current = { x: width / 2, y: height / 2 };

      // Create points with enhanced visibility
      pointsRef.current = [];
      // Adjust spacing based on density prop
      let spacingDivisor;
      switch (density) {
        case 'low':
          spacingDivisor = 12; // Larger spacing, fewer nodes
          break;
        case 'high':
          spacingDivisor = 22; // Smaller spacing, more nodes
          break;
        case 'normal':
        default:
          spacingDivisor = 18; // Original spacing
          break;
      }
      const spacing = Math.min(width, height) / spacingDivisor;
      
      for (let x = 0; x < width; x += spacing) {
        for (let y = 0; y < height; y += spacing) {
          const px = x + Math.random() * spacing;
          const py = y + Math.random() * spacing;
          const point: Partial<Point> = {
            x: px,
            originX: px,
            y: py,
            originY: py,
            active: 0,
            closest: []
          };
          pointsRef.current.push(point as Point);
        }
      }

      // Find closest points for each point
      pointsRef.current.forEach(p1 => {
        const closest: Point[] = [];
        pointsRef.current.forEach(p2 => {
          if (p1 !== p2) {
            let placed = false;
            // Adjust connections based on density
            const maxConnections = density === 'low' ? 3 : 5;

            for (let k = 0; k < maxConnections; k++) {
              if (!placed) {
                if (!closest[k]) {
                  closest[k] = p2;
                  placed = true;
                }
              }
            }

            for (let k = 0; k < maxConnections; k++) {
              if (!placed) {
                if (getDistance(p1, p2) < getDistance(p1, closest[k])) {
                  closest[k] = p2;
                  placed = true;
                }
              }
            }
          }
        });
        p1.closest = closest;
      });

      // Create enhanced 3D circles for each point
      pointsRef.current.forEach(point => {
        const circle: Circle = {
          pos: point,
          radius: 3 + Math.random() * 4, // Larger, more visible circles
          color: 'rgba(14, 165, 233, 0.8)', // Brighter blue
          active: 0,
          draw: function() {
            if (!this.active || !ctx) return;

            // Create 3D glow effect with multiple layers
            const baseRadius = this.radius;
            const glowRadius = baseRadius * 3;

            // Outer glow (cyan)
            const outerGradient = ctx.createRadialGradient(
              this.pos.x, this.pos.y, 0,
              this.pos.x, this.pos.y, glowRadius
            );
            outerGradient.addColorStop(0, `rgba(6, 182, 212, ${this.active * 0.8})`);
            outerGradient.addColorStop(0.3, `rgba(6, 182, 212, ${this.active * 0.4})`);
            outerGradient.addColorStop(1, 'rgba(6, 182, 212, 0)');

            ctx.beginPath();
            ctx.arc(this.pos.x, this.pos.y, glowRadius, 0, 2 * Math.PI, false);
            ctx.fillStyle = outerGradient;
            ctx.fill();

            // Middle glow (bright blue)
            const middleGradient = ctx.createRadialGradient(
              this.pos.x, this.pos.y, 0,
              this.pos.x, this.pos.y, baseRadius * 2
            );
            middleGradient.addColorStop(0, `rgba(14, 165, 233, ${this.active})`);
            middleGradient.addColorStop(0.5, `rgba(14, 165, 233, ${this.active * 0.6})`);
            middleGradient.addColorStop(1, 'rgba(14, 165, 233, 0)');

            ctx.beginPath();
            ctx.arc(this.pos.x, this.pos.y, baseRadius * 2, 0, 2 * Math.PI, false);
            ctx.fillStyle = middleGradient;
            ctx.fill();

            // Core circle (brightest)
            const coreGradient = ctx.createRadialGradient(
              this.pos.x - baseRadius * 0.3, this.pos.y - baseRadius * 0.3, 0,
              this.pos.x, this.pos.y, baseRadius
            );
            coreGradient.addColorStop(0, `rgba(255, 255, 255, ${this.active * 0.9})`);
            coreGradient.addColorStop(0.7, `rgba(14, 165, 233, ${this.active})`);
            coreGradient.addColorStop(1, `rgba(6, 182, 212, ${this.active * 0.8})`);

            ctx.beginPath();
            ctx.arc(this.pos.x, this.pos.y, baseRadius, 0, 2 * Math.PI, false);
            ctx.fillStyle = coreGradient;
            ctx.fill();
          }
        };
        point.circle = circle;
      });
    }

    function animate() {
      if (!ctx || !animateHeaderRef.current) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      
      pointsRef.current.forEach(point => {
        const distance = Math.abs(getDistance(targetRef.current, point));
        
        // Enhanced visibility with stronger activation zones
        if (distance < 6000) {
          point.active = 0.9; // Much more visible
          point.circle.active = 1.0;
        } else if (distance < 15000) {
          point.active = 0.7;
          point.circle.active = 0.8;
        } else if (distance < 30000) {
          point.active = 0.4;
          point.circle.active = 0.6;
        } else if (distance < 50000) {
          point.active = 0.2;
          point.circle.active = 0.3;
        } else {
          point.active = 0.05; // Keep subtle background activity
          point.circle.active = 0.1;
        }

        drawLines(point, ctx);
        point.circle.draw();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    }

    function drawLines(point: Point, ctx: CanvasRenderingContext2D) {
      if (!point.active) return;

      point.closest.forEach(closestPoint => {
        if (!closestPoint.active) return;

        const lineOpacity = Math.min(point.active, closestPoint.active);
        if (lineOpacity < 0.1) return;

        // Enhanced 3D line effect with glow
        ctx.lineWidth = 2 + (lineOpacity * 2); // Variable line width

        // Outer glow line (cyan)
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(closestPoint.x, closestPoint.y);
        ctx.strokeStyle = `rgba(6, 182, 212, ${lineOpacity * 0.6})`;
        ctx.lineWidth = 4 + (lineOpacity * 3);
        ctx.stroke();

        // Main line (bright blue)
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(closestPoint.x, closestPoint.y);
        ctx.strokeStyle = `rgba(14, 165, 233, ${lineOpacity})`;
        ctx.lineWidth = 2 + (lineOpacity * 2);
        ctx.stroke();

        // Inner bright line
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(closestPoint.x, closestPoint.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${lineOpacity * 0.8})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }

    function getDistance(p1: { x: number; y: number }, p2: { x: number; y: number }) {
      return Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2);
    }

    function shiftPoint(point: Point) {
      if (!animateHeaderRef.current) return;
      
      const duration = 1000 + Math.random() * 2000;
      const targetX = point.originX - 50 + Math.random() * 100;
      const targetY = point.originY - 50 + Math.random() * 100;
      
      const startTime = Date.now();
      const startX = point.x;
      const startY = point.y;
      
      function animatePoint() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = easeInOutCirc(progress);
        
        point.x = startX + (targetX - startX) * easeProgress;
        point.y = startY + (targetY - startY) * easeProgress;
        
        if (progress < 1) {
          requestAnimationFrame(animatePoint);
        } else {
          setTimeout(() => shiftPoint(point), Math.random() * 1000);
        }
      }
      
      animatePoint();
    }

    function easeInOutCirc(t: number): number {
      return t < 0.5 
        ? (1 - Math.sqrt(1 - Math.pow(2 * t, 2))) / 2
        : (Math.sqrt(1 - Math.pow(-2 * t + 2, 2)) + 1) / 2;
    }

    function handleMouseMove(e: MouseEvent) {
      const rect = container?.getBoundingClientRect();
      if (!rect) return;

      // Get mouse position relative to the canvas
      targetRef.current.x = e.clientX - rect.left;
      targetRef.current.y = e.clientY - rect.top;
    }

    function handleHeroMouseMove(e: MouseEvent) {
      if (!container) return;
      const rect = container.getBoundingClientRect();

      // Check if mouse is within the hero section bounds
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        targetRef.current.x = e.clientX - rect.left;
        targetRef.current.y = e.clientY - rect.top;
      }
    }

    function handleScroll() {
      const scrollY = window.scrollY;
      animateHeaderRef.current = scrollY < height;
    }

    function handleResize() {
      initCanvas();
    }

    // Initialize
    initCanvas();
    animate();

    // Start point animations
    pointsRef.current.forEach(point => {
      setTimeout(() => shiftPoint(point), Math.random() * 2000);
    });

    // Add event listeners
    canvas.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousemove', handleHeroMouseMove);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      canvas.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousemove', handleHeroMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden z-10"
      style={{ pointerEvents: 'none' }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{
          background: 'transparent',
          mixBlendMode: 'screen',
          pointerEvents: 'auto'
        }}
      />
    </div>
  );
}
