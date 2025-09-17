import React, { useEffect, useRef, useCallback } from "react";

const ParticleOrbitEffect = ({
  className = "",
  style = {},
  particleCount = 25,
  radius = 70,
  particleSpeed = 0.025,
  radiusScale = 1.5,
  intensity = 1,
  fadeOpacity = 0.05,
  colorRange = [0, 360],
  disabled = false,
  followMouse = true,
  autoColors = true,
  particleSize = 2,
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef();
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, isDown: false, radiusScale: 1 });
  const colorTimerRef = useRef(0);

  const generateColor = useCallback(
    (hue) => {
      const h = hue ?? colorRange[0] + Math.random() * (colorRange[1] - colorRange[0]);
      return `hsl(${h}, 70%, 60%)`;
    },
    [colorRange]
  );

  const createParticles = useCallback(
    (initialX, initialY) => {
      const particles = [];
      for (let i = 0; i < particleCount; i++) {
        const hue = colorRange[0] + Math.random() * (colorRange[1] - colorRange[0]);
        particles.push({
          size: particleSize,
          position: { x: initialX, y: initialY },
          offset: { x: 0, y: 0 },
          shift: { x: initialX, y: initialY },
          speed: particleSpeed + Math.random() * particleSpeed,
          targetSize: particleSize,
          fillColor: generateColor(hue),
          orbit: radius * 0.5 + radius * 0.5 * Math.random(),
          hue,
          trail: [],
        });
      }
      return particles;
    },
    [particleCount, particleSpeed, particleSize, radius, generateColor, colorRange]
  );

  const updateCanvasDimensions = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    mouseRef.current.x = width / 2;
    mouseRef.current.y = height / 2;
    particlesRef.current = createParticles(mouseRef.current.x, mouseRef.current.y);
  }, [createParticles]);

  useEffect(() => {
    if (disabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleMouseMove = (e) => {
      if (!followMouse) return;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleTouchMove = (e) => {
      if (!followMouse || e.touches.length === 0) return;
      mouseRef.current.x = e.touches[0].clientX;
      mouseRef.current.y = e.touches[0].clientY;
    };

    const draw = () => {
      if (!ctx || !canvas) return;

      if (autoColors) {
        colorTimerRef.current += 0.016;
        if (colorTimerRef.current >= 2) {
          colorTimerRef.current = 0;
          particlesRef.current.forEach((p) => {
            p.hue = colorRange[0] + Math.random() * (colorRange[1] - colorRange[0]);
            p.fillColor = generateColor(p.hue);
          });
        }
      }

      const targetScale = mouseRef.current.isDown ? radiusScale : 1;
      mouseRef.current.radiusScale += (targetScale - mouseRef.current.radiusScale) * 0.02;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle, i) => {
        particle.offset.x += particle.speed * intensity;
        particle.offset.y += particle.speed * intensity;

        particle.shift.x += (mouseRef.current.x - particle.shift.x) * particle.speed * intensity;
        particle.shift.y += (mouseRef.current.y - particle.shift.y) * particle.speed * intensity;

        const orbitRadius = particle.orbit * mouseRef.current.radiusScale * intensity;
        particle.position.x = particle.shift.x + Math.cos(i + particle.offset.x) * orbitRadius;
        particle.position.y = particle.shift.y + Math.sin(i + particle.offset.y) * orbitRadius;

        particle.trail.push({ x: particle.position.x, y: particle.position.y, alpha: 1 });
        if (particle.trail.length > 40) particle.trail.shift();

        particle.trail.forEach((point, idx) => {
          point.alpha = ((idx + 1) / particle.trail.length) * fadeOpacity * 20;
        });

        for (let j = 1; j < particle.trail.length; j++) {
          const prev = particle.trail[j - 1];
          const curr = particle.trail[j];
          ctx.beginPath();
          ctx.strokeStyle = particle.fillColor;
          ctx.lineWidth = particle.size * 0.3 * curr.alpha;
          ctx.globalAlpha = curr.alpha;
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.fillStyle = particle.fillColor;
        ctx.globalAlpha = 0.9;
        ctx.arc(particle.position.x, particle.position.y, particle.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(draw);
    };

    updateCanvasDimensions();
    window.addEventListener("resize", updateCanvasDimensions);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    animationRef.current = requestAnimationFrame(draw);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", updateCanvasDimensions);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [disabled, followMouse, autoColors, radiusScale, intensity, fadeOpacity, colorRange, generateColor, updateCanvasDimensions]);

  if (disabled) return null;

  return <canvas ref={canvasRef} className={`particle-orbit-effect ${className}`} style={style} aria-hidden="true" />;
};

export default ParticleOrbitEffect;
