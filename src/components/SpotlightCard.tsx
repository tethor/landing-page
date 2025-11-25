/**
 * Enhanced SpotlightCard Component
 *
 * Optimized spotlight effect component with improved performance and accessibility.
 */

'use client';

import React, { useId } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  /**
   * Intensidad del spotlight (0.05 = suave, 0.1 = intenso)
   * @default 0.05
   */
  intensity?: number;
  /**
   * Tamaño del spotlight en píxeles
   * @default 650
   */
  size?: number;
  /**
   * Habilitar efecto de spotlight
   * @default true
   */
  enableSpotlight?: boolean;
  /**
   * Mouse enter event handler
   */
  onMouseEnter?: () => void;
}

/**
 * SpotlightCard Component with Mouse-Tracking Effect
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = "",
  intensity = 0.05,
  size = 650,
  enableSpotlight = true,
  onMouseEnter,
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardId = useId();

  // Manejadores de eventos optimizados
  const handleMouseMove = React.useCallback((event: React.MouseEvent) => {
    const { left, top } = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - left);
    mouseY.set(event.clientY - top);
  }, [mouseX, mouseY]);

  const handleMouseLeave = React.useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  // Generar estilo de spotlight con soporte para intensidad
  const spotlightStyle = useMotionTemplate`
    radial-gradient(
      ${size}px circle at ${mouseX}px ${mouseY}px,
      rgba(255,255,255,${intensity}),
      transparent 80%
    )
  `;

  return (
    <div
      id={cardId}
      className={cn(
        "group relative border border-border/50 bg-gradient-to-br from-background/40 via-background/20 to-background/10 overflow-hidden rounded-2xl hover:border-border transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-foreground/5 backdrop-blur-sm",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/[0.08] before:to-transparent before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
        className
      )}
      onMouseEnter={onMouseEnter}
      onMouseMove={enableSpotlight ? handleMouseMove : undefined}
      onMouseLeave={enableSpotlight ? handleMouseLeave : undefined}
      role="region"
      aria-label="Tarjeta con efecto de spotlight"
    >
      {enableSpotlight && (
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100"
          style={{ background: spotlightStyle }}
          aria-hidden="true"
        />
      )}

      <div className="relative h-full flex flex-col justify-center z-10">
        {children}
      </div>
    </div>
  );
};

/**
 * Enhanced SpotlightCard with Audio Feedback
 */
interface SpotlightCardWithAudioProps extends SpotlightCardProps {
  /**
   * Tipo de sonido a reproducir en hover
   * @default 'hover'
   */
  soundType?: 'hover' | 'success' | 'click' | 'error';
  /**
   * Habilitar audio feedback
   * @default true
   */
  enableAudio?: boolean;
}

export const SpotlightCardWithAudio: React.FC<SpotlightCardWithAudioProps> = ({
  children,
  soundType = 'hover',
  enableAudio = true,
  ...props
}) => {
  const playSound = React.useCallback(async () => {
    if (!enableAudio) return;
    try {
      // Importar dinámicamente para evitar SSR issues
      const { playSound: audioPlaySound } = await import('@/lib/audio');
      audioPlaySound(soundType);
    } catch (error) {
      console.warn('Audio no disponible:', error);
    }
  }, [soundType, enableAudio]);

  const handleMouseEnter = React.useCallback(() => {
    playSound();
  }, [playSound]);

  return (
    <SpotlightCard
      {...props}
      onMouseEnter={handleMouseEnter}
    >
      {children}
    </SpotlightCard>
  );
};

/**
 * Grid Container for SpotlightCards
 */
interface SpotlightGridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4 | 5;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const SpotlightGrid: React.FC<SpotlightGridProps> = ({
  children,
  columns = 3,
  gap = 'md',
  className = ""
}) => {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
  };

  const gapClasses = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-12',
  };

  return (
    <div
      className={cn(
        'grid',
        gridClasses[columns],
        gapClasses[gap],
        className
      )}
    >
      {children}
    </div>
  );
};

export default SpotlightCard;