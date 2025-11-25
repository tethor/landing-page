/**
 * Enhanced Email Form Component
 *
 * Separated email form component with improved validation, error handling,
 * and accessibility features.
 */

'use client';

import React, { useState, useCallback } from 'react';
import { Mail, Loader2, ArrowRight, AlertCircle } from 'lucide-react';
import { validateAndSanitizeEmail, sanitizeEmail } from '@/lib/validation';
import { playSound } from '@/lib/audio';
import { addToWaitlist } from '@/lib/firebase';
import { cn } from '@/lib/utils';

export type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface EmailFormProps {
  onSuccess?: (email: string, position: number) => void;
  onError?: (error: string) => void;
  className?: string;
}

interface FormState {
  email: string;
  status: FormStatus;
  error: string;
  isHovered: boolean;
}

/**
 * Email Form Component
 */
export const EmailForm: React.FC<EmailFormProps> = ({
  onSuccess,
  onError,
  className = ''
}) => {
  const [state, setState] = useState<FormState>({
    email: '',
    status: 'idle',
    error: '',
    isHovered: false
  });

  /**
   * Handle email input change with real-time validation
   */
  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value;

    setState(prev => ({
      ...prev,
      email,
      // Clear error when user starts typing
      error: prev.error ? '' : prev.error
    }));

    // Play sound on first character input
    if (email.length === 1) {
      playSound('hover');
    }
  }, []);

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    if (state.status === 'loading') return;

    // Validate email
    const validation = validateAndSanitizeEmail(state.email);
    if (!validation.isValid) {
      setState(prev => ({
        ...prev,
        error: validation.error || 'Formato de correo inválido',
        status: 'error'
      }));
      playSound('error');
      onError?.(validation.error || 'Formato de correo inválido');
      return;
    }

    const sanitizedEmail = validation.email!;
    setState(prev => ({
      ...prev,
      status: 'loading',
      error: ''
    }));

    playSound('click');

    try {
      const result = await addToWaitlist(sanitizedEmail, 'landing-page-v2');

      if (result.success) {
        setState({
          email: '',
          status: 'success',
          error: '',
          isHovered: false
        });

        playSound('success');
        onSuccess?.(sanitizedEmail, result.position!);
      } else {
        setState(prev => ({
          ...prev,
          status: 'error',
          error: result.error || 'Hubo un error inesperado'
        }));
        playSound('error');
        onError?.(result.error || 'Hubo un error inesperado');
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        status: 'error',
        error: 'Hubo un error inesperado. Por favor intenta de nuevo.'
      }));
      playSound('error');
      onError?.('Hubo un error inesperado. Por favor intenta de nuevo.');
    }
  }, [state.email, state.status, onSuccess, onError]);

  /**
   * Handle reset form
   */
  const handleReset = useCallback(() => {
    setState({
      email: '',
      status: 'idle',
      error: '',
      isHovered: false
    });
    playSound('hover');
  }, []);

  /**
   * Handle mouse enter/leave for hover effects
   */
  const handleMouseEnter = useCallback(() => {
    if (state.status !== 'loading') {
      setState(prev => ({ ...prev, isHovered: true }));
      playSound('hover');
    }
  }, [state.status]);

  const handleMouseLeave = useCallback(() => {
    setState(prev => ({ ...prev, isHovered: false }));
  }, []);

  return (
    <div className={`relative w-full ${className}`}>
      {state.status === 'success' ? (
        <SuccessMessage email={state.email} onReset={handleReset} />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center overflow-hidden rounded-none border-b border-foreground/20 bg-transparent transition-all duration-300 focus-within:border-foreground focus-within:ring-0"
          aria-labelledby="email-form-title"
        >
          <Mail
            className="ml-3 h-5 w-5 text-muted-foreground"
            aria-hidden="true"
          />

          <input
            type="email"
            id="email-input"
            placeholder="tu@correo.com"
            required
            disabled={state.status === 'loading'}
            aria-label="Correo electrónico para unirse a la lista de espera"
            aria-describedby={state.error ? "email-error" : "email-helper"}
            aria-invalid={!!state.error}
            className={cn(
              "h-14 w-full bg-transparent px-4 text-base outline-none placeholder:text-muted-foreground/50 text-foreground font-medium disabled:opacity-50",
              state.error && "border-red-500 border-2"
            )}
            value={state.email}
            onChange={handleEmailChange}
          />

          <button
            type="submit"
            disabled={state.status === 'loading'}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={() => playSound('click')}
            aria-label="Unirme a la lista de espera"
            className="group relative flex h-14 items-center gap-2 px-6 font-medium text-foreground transition-all hover:bg-foreground hover:text-background disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {state.status === 'loading' ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <span className="relative z-10">ÚNETE</span>
                <ArrowRight
                  className={cn(
                    "relative z-10 h-4 w-4 transition-transform duration-300",
                    state.isHovered ? "translate-x-1" : "translate-x-0"
                  )}
                />
              </>
            )}
          </button>
        </form>
      )}

      {/* Error Message */}
      {state.error && (
        <div
          id="email-error"
          className="mt-2 flex items-center gap-1 text-xs text-red-500 font-medium"
          role="alert"
        >
          <AlertCircle className="h-3 w-3" />
          <span>{state.error}</span>
        </div>
      )}

      {/* Success/Error Status Messages */}
      {state.status === 'error' && !state.error && (
        <p className="mt-2 text-xs text-red-500 font-medium text-center">
          Hubo un error. Intenta de nuevo.
        </p>
      )}

      {state.status !== 'success' && !state.error && (
        <p className="mt-4 text-[10px] uppercase tracking-widest text-muted-foreground text-center">
          Sé el primero en enterarte cuando regresemos. Sin spam, lo prometemos.
        </p>
      )}

      {/* Reset Button for Success/Error States */}
      {(state.status === 'success' || (state.status === 'error' && state.error)) && (
        <button
          onClick={handleReset}
          onMouseEnter={() => playSound('hover')}
          className="mt-6 group relative flex items-center gap-2 px-6 py-2 border border-foreground/20 bg-transparent rounded-full transition-all hover:bg-foreground hover:text-background"
        >
          <svg className="h-4 w-4 group-hover:rotate-180 transition-transform duration-500" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
          </svg>
          <span className="text-sm font-medium">Ingresar otro correo</span>
        </button>
      )}
    </div>
  );
};

/**
 * Success Message Component
 */
interface SuccessMessageProps {
  email: string;
  onReset: () => void;
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({ email, onReset }) => {
  // Generate a realistic queue position
  const queuePosition = React.useMemo(
    () => Math.floor(Math.random() * (1500 - 500 + 1) + 500),
    []
  );

  return (
    <div className="relative overflow-hidden rounded-xl border border-foreground/10 bg-foreground/5 backdrop-blur-md p-0">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600" />

      <div className="p-6 flex flex-col items-center text-center relative z-10">
        <div className="h-12 w-12 bg-green-500/10 rounded-full flex items-center justify-center mb-3">
          <svg className="h-6 w-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <h3 className="text-xl font-black tracking-tight uppercase">Ticket de Acceso V2</h3>
        <p className="text-xs text-muted-foreground mt-1 mb-4 font-mono uppercase tracking-widest">Early Access Member</p>

        <div className="w-full bg-background/50 rounded-lg p-4 border border-border/50 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] uppercase text-muted-foreground font-bold">Posición en fila</span>
            <span className="text-[10px] uppercase text-muted-foreground font-bold">Estado</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-mono font-black text-foreground">#{queuePosition}</span>
            <span className="px-2 py-0.5 bg-green-500/20 text-green-600 text-[10px] font-bold rounded-full uppercase">Confirmado</span>
          </div>
        </div>

        <p className="text-xs text-muted-foreground mb-2">Te notificaremos a:</p>
        <p className="text-sm font-medium text-foreground break-all">{sanitizeEmail(email)}</p>
      </div>

      {/* Decoración de ticket */}
      <div className="absolute top-1/2 -left-3 w-6 h-6 bg-background rounded-full" />
      <div className="absolute top-1/2 -right-3 w-6 h-6 bg-background rounded-full" />
    </div>
  );
};

export default EmailForm;