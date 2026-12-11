"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  opacity: number;
  size: number;
}

interface MousePosition {
  x: number;
  y: number;
  active: boolean;
}

interface ParticleCanvasProps {
  accentColor?: string;
  particleColor?: string;
  spacing?: number;
  interactionRadius?: number;
  maxParticles?: number;
  reducedMotion?: boolean;
}

export function ParticleCanvas({
  accentColor = "#4F46E5",
  particleColor = "#1E293B",
  spacing = 48,
  interactionRadius = 140,
  maxParticles = 1200,
  reducedMotion = false,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<MousePosition>({ x: 0, y: 0, active: false });
  const dprRef = useRef(1);
  const widthRef = useRef(0);
  const heightRef = useRef(0);
  const initializedRef = useRef(false);
  const [isVisible, setIsVisible] = useState(true);

  const initParticles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    dprRef.current = window.devicePixelRatio || 1;
    widthRef.current = window.innerWidth;
    heightRef.current = window.innerHeight;

    canvas.style.width = widthRef.current + "px";
    canvas.style.height = heightRef.current + "px";
    canvas.width = widthRef.current * dprRef.current;
    canvas.height = heightRef.current * dprRef.current;

    const particles: Particle[] = [];
    const cols = Math.ceil(widthRef.current / spacing);
    const rows = Math.ceil(heightRef.current / spacing);

    for (let col = 0; col < cols; col++) {
      for (let row = 0; row < rows; row++) {
        if (particles.length >= maxParticles) break;

        const ox = col * spacing + spacing / 2 + (Math.random() - 0.5) * (spacing * 0.3);
        const oy = row * spacing + spacing / 2 + (Math.random() - 0.5) * (spacing * 0.3);

        particles.push({
          x: ox,
          y: oy,
          ox,
          oy,
          vx: 0,
          vy: 0,
          opacity: 0.25 + Math.random() * 0.35,
          size: 1.2 + Math.random() * 0.8,
        });
      }
      if (particles.length >= maxParticles) break;
    }

    particlesRef.current = particles;
    initializedRef.current = true;
  }, [spacing, maxParticles]);

  const handleResize = useCallback(() => {
    initParticles();
  }, [initParticles]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: 0, y: 0, active: false };
  }, []);

  const handleVisibilityChange = useCallback(() => {
    setIsVisible(!document.hidden);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    initParticles();

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [initParticles, handleResize, handleMouseMove, handleMouseLeave, handleVisibilityChange]);

  useEffect(() => {
    if (reducedMotion) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const springStrength = 0.025;
    const damping = 0.88;
    const repelStrength = 0.65;
    const ambientForce = 0.003;

    const render = () => {
      if (!isVisible) {
        animationRef.current = requestAnimationFrame(render);
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;
      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        let ax = 0;
        let ay = 0;

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < interactionRadius && dist > 0.5) {
            const force = (1 - dist / interactionRadius) * repelStrength;
            ax += (-dx / dist) * force;
            ay += (-dy / dist) * force;
          }
        }

        const springX = (p.ox - p.x) * springStrength;
        const springY = (p.oy - p.y) * springStrength;
        ax += springX;
        ay += springY;

        const angle = (p.ox + p.oy) * 0.001 + Date.now() * 0.0001;
        ax += Math.cos(angle) * ambientForce;
        ay += Math.sin(angle) * ambientForce;

        p.vx = (p.vx + ax) * damping;
        p.vy = (p.vy + ay) * damping;

        p.x += p.vx;
        p.y += p.vy;

        const distToMouse = mouse.active
          ? Math.sqrt(Math.pow(mouse.x - p.x, 2) + Math.pow(mouse.y - p.y, 2))
          : Infinity;

        let renderOpacity = p.opacity;
        let renderSize = p.size;

        if (distToMouse < interactionRadius) {
          const influence = 1 - distToMouse / interactionRadius;
          renderOpacity = Math.min(1, p.opacity + influence * 0.5);
          renderSize = p.size + influence * 1.5;
        }

        ctx.beginPath();
        ctx.globalAlpha = renderOpacity;

        const gradient = ctx.createRadialGradient(
          p.x * dprRef.current,
          p.y * dprRef.current,
          0,
          p.x * dprRef.current,
          p.y * dprRef.current,
          renderSize * dprRef.current * 2
        );

        if (distToMouse < interactionRadius && mouse.active) {
          gradient.addColorStop(0, accentColor);
          gradient.addColorStop(0.4, `${accentColor}CC`);
          gradient.addColorStop(1, `${particleColor}00`);
        } else {
          gradient.addColorStop(0, particleColor);
          gradient.addColorStop(1, `${particleColor}00`);
        }

        ctx.fillStyle = gradient;
        ctx.arc(
          p.x * dprRef.current,
          p.y * dprRef.current,
          renderSize * dprRef.current * 1.5,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [accentColor, particleColor, interactionRadius, isVisible, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full block pointer-events-none select-none -z-10"
      aria-hidden="true"
    />
  );
}