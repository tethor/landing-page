/**
 * Enhanced AudioManager with Singleton Pattern and Memory Management
 *
 * Advanced audio management system with optimized resource handling,
 * autoplay policy compliance, and comprehensive error handling.
 */

import { useEffect, useRef } from 'react';

export type SoundType = 'hover' | 'success' | 'click' | 'error';

class AudioManager {
  private static instance: AudioManager;
  private audioContext: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private isInitialized = false;
  private activeOscillators: Set<AudioScheduledSourceNode> = new Set();
  private volume = 0.02; // Default volume

  private constructor() {}

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  /**
   * Initialize the AudioContext with error handling
   */
  private async initialize(): Promise<boolean> {
    if (this.isInitialized) return true;
    if (typeof window === 'undefined') return false;

    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) {
        console.warn('Web Audio API no soportado');
        return false;
      }

      this.audioContext = new AudioContext();
      this.gainNode = this.audioContext.createGain();

      // Configurar el nodo de ganancia
      this.gainNode.gain.setValueAtTime(this.volume, this.audioContext.currentTime);
      this.gainNode.connect(this.audioContext.destination);

      // Suspender inicialmente para cumplir con políticas de autoplay
      if (this.audioContext.state === 'running') {
        await this.audioContext.suspend();
      }

      this.isInitialized = true;
      this.setupEventHandlers();
      return true;
    } catch (error) {
      console.warn('AudioContext no disponible:', error);
      return false;
    }
  }

  /**
   * Setup event handlers for tab visibility and page lifecycle
   */
  private setupEventHandlers(): void {
    if (typeof document === 'undefined' || !this.audioContext) return;

    // Manejar visibilidad de pestaña
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.suspend();
      } else {
        this.resume();
      }
    });

    // Manejar descarga de página
    window.addEventListener('beforeunload', () => {
      this.cleanup();
    });

    // Manejar eventos de usuario para reanudar audio
    const resumeTriggers = ['click', 'keydown', 'touchstart'];
    resumeTriggers.forEach(event => {
      document.addEventListener(event, () => this.resume(), { once: true });
    });
  }

  /**
   * Create an oscillator with automatic cleanup
   */
  private createOscillator(
    type: OscillatorType = 'sine',
    frequency: number,
    startTime: number,
    duration: number
  ): AudioScheduledSourceNode | null {
    if (!this.audioContext || !this.gainNode) return null;

    try {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      // Configurar oscilador
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, startTime);

      // Configurar envolvente de amplitud
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.05, startTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      // Conectar nodos
      osc.connect(gain);
      gain.connect(this.gainNode);

      // Programar inicio y fin
      osc.start(startTime);
      osc.stop(startTime + duration);

      // Mantener referencia para limpieza
      this.activeOscillators.add(osc);

      // Limpiar automáticamente después de que termine
      setTimeout(() => {
        this.cleanupOscillator(osc);
      }, duration * 1000);

      return osc;
    } catch (error) {
      console.error('Error creando oscilador:', error);
      return null;
    }
  }

  /**
   * Clean up a specific oscillator
   */
  private cleanupOscillator(osc: AudioScheduledSourceNode): void {
    try {
      if (osc) {
        osc.disconnect();
        this.activeOscillators.delete(osc);
      }
    } catch (error) {
      console.warn('Error limpiando oscilador:', error);
    }
  }

  /**
   * Play different types of sounds
   */
  public async playSound(type: SoundType): Promise<void> {
    if (!(await this.initialize())) return;
    if (!this.audioContext) return;

    const now = this.audioContext.currentTime;

    switch (type) {
      case 'hover':
        // Blip tecnológico suave
        this.createOscillator('sine', 800, now, 0.05);
        break;

      case 'click':
        // Click mecánico
        this.createOscillator('square', 200, now, 0.03);
        break;

      case 'success':
        // Acorde de éxito (La Mayor)
        const notes = [440, 554, 659];
        notes.forEach((freq, i) => {
          setTimeout(() => {
            this.createOscillator('sine', freq, now + i * 0.1, 1.5);
          }, i * 100);
        });
        break;

      case 'error':
        // Tono de error (grave)
        this.createOscillator('sawtooth', 220, now, 0.2);
        break;
    }
  }

  /**
   * Resume the audio context (required by autoplay policies)
   */
  public async resume(): Promise<void> {
    if (!this.audioContext) return;

    try {
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }
    } catch (error) {
      console.warn('Error reanudando AudioContext:', error);
    }
  }

  /**
   * Suspend the audio context to save resources
   */
  public async suspend(): Promise<void> {
    if (!this.audioContext) return;

    try {
      if (this.audioContext.state === 'running') {
        await this.audioContext.suspend();
      }
    } catch (error) {
      console.warn('Error suspendiendo AudioContext:', error);
    }
  }

  /**
   * Set global volume with safety limits
   */
  public setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));

    if (this.gainNode && this.audioContext) {
      try {
        this.gainNode.gain.setValueAtTime(this.volume, this.audioContext.currentTime);
      } catch (error) {
        console.warn('Error ajustando volumen:', error);
      }
    }
  }

  /**
   * Get current volume
   */
  public getVolume(): number {
    return this.volume;
  }

  /**
   * Clean up all resources
   */
  public cleanup(): void {
    // Limpiar osciladores activos
    this.activeOscillators.forEach(osc => {
      try {
        if (osc.stop) osc.stop();
        if (osc.disconnect) osc.disconnect();
      } catch (error) {
        console.warn('Error limpiando oscilador:', error);
      }
    });
    this.activeOscillators.clear();

    // Suspender y limpiar AudioContext
    if (this.audioContext) {
      try {
        if (this.audioContext.state === 'running') {
          this.audioContext.suspend();
        }
        this.audioContext.close();
      } catch (error) {
        console.warn('Error cerrando AudioContext:', error);
      }
    }

    this.audioContext = null;
    this.gainNode = null;
    this.isInitialized = false;
  }

  /**
   * Check if audio is available
   */
  public isAvailable(): boolean {
    return typeof window !== 'undefined' && !!window.AudioContext;
  }

  /**
   * Check if audio is currently initialized
   */
  public isReady(): boolean {
    return this.isInitialized && this.audioContext?.state === 'running';
  }
}

// Instancia global
const audioManager = AudioManager.getInstance();

// Hook para usar el AudioManager en componentes React
export const useAudioManager = () => {
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const playSound = async (type: SoundType) => {
    if (!isMounted.current) return;
    await audioManager.resume();
    await audioManager.playSound(type);
  };

  const setVolume = (volume: number) => {
    if (!isMounted.current) return;
    audioManager.setVolume(volume);
  };

  const cleanup = () => {
    if (!isMounted.current) return;
    audioManager.cleanup();
  };

  return {
    playSound,
    setVolume,
    cleanup,
    isAvailable: audioManager.isAvailable(),
    isReady: audioManager.isReady(),
    getVolume: () => audioManager.getVolume(),
  };
};

// Función de conveniencia para uso directo
export const playSound = async (type: SoundType) => {
  await audioManager.resume();
  await audioManager.playSound(type);
};

export { AudioManager };
export default audioManager;