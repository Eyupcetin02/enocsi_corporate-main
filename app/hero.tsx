"use client";
import { motion, useAnimationFrame } from "framer-motion";
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";

const PARTICLE_COUNT = 32;
const AREA_WIDTH = 1000;
const AREA_HEIGHT = 600;

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  initialX: number;
  initialY: number;
}

export default function HeroSection({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [center, setCenter] = useState({ x: 0, y: 0 });

  // Create initial particles with static positions
  const [particles, setParticles] = useState<Particle[]>([]);

  // Initialize particles on client-side mount to avoid hydration mismatch
  useLayoutEffect(() => {
    const initialParticles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const x = Math.random() * AREA_WIDTH - AREA_WIDTH / 2;
      const y = Math.random() * AREA_HEIGHT - AREA_HEIGHT / 2;
      const size = Math.random() * 6 + 4;

      return {
        id: i,
        x,
        y,
        size,
        color: "var(--accent)",
        initialX: x,
        initialY: y,
      };
    });

    setParticles(initialParticles);
  }, []);

  useLayoutEffect(() => {
    const updateCenter = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setCenter({ x: rect.width / 2, y: rect.height / 2 });
    };

    updateCenter();

    // Handle window resize
    window.addEventListener("resize", updateCenter);
    return () => window.removeEventListener("resize", updateCenter);
  }, []);

  // Animation için gerekli değişkenler
  const timeRef = useRef(0);

  useAnimationFrame((_, delta) => {
    timeRef.current += delta * 0.001; // saniyeye çevir

    setParticles((current) => {
      if (current.length === 0) return current;

      return current.map((particle, i) => {
        // Başlangıç pozisyonu etrafında sinüs dalgası ile yumuşak hareket
        const moveRange = 40;
        const speed = 0.5;
        const x =
          particle.initialX + Math.sin(timeRef.current * speed + i) * moveRange;
        const y =
          particle.initialY +
          Math.cos(timeRef.current * speed + i * 0.7) * moveRange;

        return { ...particle, x, y };
      });
    });
  });

  // MARK: calculateDistance
  const calculateDistance = useCallback(
    (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      return Math.sqrt(dx * dx + dy * dy);
    },
    []
  );

  // MARK: MAX_CONNECTION_DISTANCE
  const MAX_CONNECTION_DISTANCE = 150;

  // Calculate lines based on current particle positions
  const lines = useMemo(() => {
    if (particles.length === 0) return [];

    const result = [];
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];

        if (!p1 || !p2) continue;

        const distance = calculateDistance(p1, p2);

        if (distance <= MAX_CONNECTION_DISTANCE) {
          result.push({
            key: `${i}-${j}`,
            x1: center.x + p1.x,
            y1: center.y + p1.y,
            x2: center.x + p2.x,
            y2: center.y + p2.y,
          });
        }
      }
    }
    return result;
  }, [particles, center, calculateDistance]);

  return (
    <section
      ref={containerRef}
      className="relative flex items-center justify-center overflow-hidden"
    >
      <div className="absolute h-full w-full">
        {/* Background lines */}
        <svg className="pointer-events-none absolute left-0 top-0 z-0 h-full w-full">
          {lines.map((line) => (
            <line
              key={line.key}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              className="stroke-accent/15"
              strokeWidth="1.5"
            />
          ))}
        </svg>

        {/* Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="bg-accent/25 absolute z-10 rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              top: `calc(50% - ${particle.size / 2}px)`,
              left: `calc(50% - ${particle.size / 2}px)`,
              x: particle.x,
              y: particle.y,
            }}
          />
        ))}
      </div>

      {children}
    </section>
  );
}
