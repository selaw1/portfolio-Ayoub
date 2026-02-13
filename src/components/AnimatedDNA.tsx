import { useEffect, useRef } from 'react';

export default function AnimatedDNA() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // DNA helix parameters
    let helixRadius = 80;
    const helixHeight = window.innerHeight * 1.5;
    const helixSpeed = 0.0005;
    const pointCount = 150;
    let offset = 0;

    // Purple color palette
    const colors = {
      strand1: '#7B61FF',
      strand2: '#A78BFA',
      connection: '#C4B5FD',
      glow: 'rgba(123, 97, 255, 0.3)',
    };

    const drawDNA = () => {
      // Recalculate center and responsive radius on each draw
      const centerX = canvas.width / 2;
      // Make helix radius responsive based on screen width
      helixRadius = Math.min(80, canvas.width * 0.15);
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw connections first (behind)
      for (let i = 0; i < pointCount; i++) {
        const y = (i / pointCount) * helixHeight - (helixHeight / 4);
        const angle1 = (i * 0.15) + offset;
        const angle2 = angle1 + Math.PI;
        
        const x1 = centerX + Math.sin(angle1) * helixRadius;
        const x2 = centerX + Math.sin(angle2) * helixRadius;
        
        // Only draw connections at certain intervals for the ladder effect
        if (i % 4 === 0) {
          // Gradient for connection
          const gradient = ctx.createLinearGradient(x1, y, x2, y);
          gradient.addColorStop(0, colors.strand1);
          gradient.addColorStop(0.5, colors.connection);
          gradient.addColorStop(1, colors.strand2);
          
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.4;
          ctx.beginPath();
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y);
          ctx.stroke();
        }
      }

      // Draw strands (on top)
      ctx.globalAlpha = 1;
      
      // First strand
      ctx.strokeStyle = colors.strand1;
      ctx.lineWidth = 4;
      ctx.shadowBlur = 15;
      ctx.shadowColor = colors.glow;
      ctx.beginPath();
      for (let i = 0; i < pointCount; i++) {
        const y = (i / pointCount) * helixHeight - (helixHeight / 4);
        const angle = (i * 0.15) + offset;
        const x = centerX + Math.sin(angle) * helixRadius;
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Second strand
      ctx.strokeStyle = colors.strand2;
      ctx.shadowColor = colors.glow;
      ctx.beginPath();
      for (let i = 0; i < pointCount; i++) {
        const y = (i / pointCount) * helixHeight - (helixHeight / 4);
        const angle = (i * 0.15) + offset + Math.PI;
        const x = centerX + Math.sin(angle) * helixRadius;
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw nucleotide points
      ctx.shadowBlur = 10;
      for (let i = 0; i < pointCount; i++) {
        const y = (i / pointCount) * helixHeight - (helixHeight / 4);
        const angle1 = (i * 0.15) + offset;
        const angle2 = angle1 + Math.PI;
        
        const x1 = centerX + Math.sin(angle1) * helixRadius;
        const x2 = centerX + Math.sin(angle2) * helixRadius;
        
        // First strand points
        ctx.fillStyle = colors.strand1;
        ctx.shadowColor = colors.glow;
        ctx.beginPath();
        ctx.arc(x1, y, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // Second strand points
        ctx.fillStyle = colors.strand2;
        ctx.beginPath();
        ctx.arc(x2, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update offset for animation
      offset += helixSpeed * 60;
    };

    const animate = () => {
      drawDNA();
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 opacity-20 dark:opacity-10"
      style={{ pointerEvents: 'none' }}
    />
  );
}
