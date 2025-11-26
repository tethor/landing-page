"use client";

import * as React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageSquare, X } from "lucide-react";

interface FeedbackFormData {
  name: string;
  email: string;
  message: string;
  contactPermission: boolean;
}

interface FeedbackFormProps {
  onClose: () => void;
}

export function FeedbackForm({ onClose }: FeedbackFormProps) {
  const [formData, setFormData] = useState<FeedbackFormData>({
    name: '',
    email: '',
    message: '',
    contactPermission: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simular envío del formulario
      await new Promise(resolve => setTimeout(resolve, 2000));

      console.log('Formulario de feedback enviado:', formData);
      setSubmitStatus('success');

      // Resetear formulario después de éxito
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          message: '',
          contactPermission: false
        });
        setSubmitStatus('idle');
        onClose();
      }, 2000);

    } catch (error) {
      console.error('Error al enviar feedback:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-full min-h-[300px] flex flex-col items-center justify-center text-center p-8 bg-background"
      >
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-4">
          <Send className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          ¡Gracias por tu mensaje!
        </h2>
        <p className="text-muted-foreground mb-6 max-w-sm">
          Tu opinión es muy valiosa para nosotros.
          Estamos trabajando para mejorar continuamente.
        </p>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-green-200 border-t-green-600 rounded-full"
        />
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background max-h-[85dvh]">
      {/* Encabezado Fijo */}
      <div className="flex-none p-4 sm:p-6 bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border sticky top-0 z-10 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
              <MessageSquare className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground leading-tight">
                Cuéntanos tu experiencia
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Ayúdanos a mejorar
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Cuerpo Scrolleable */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 scrollbar-thin scrollbar-thumb-muted-foreground/20">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 pb-6">
          {/* Nombre y Email en grid en desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Nombre *
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2.5 border border-border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-colors text-sm"
                placeholder="Tu nombre"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email *
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-3 py-2.5 border border-border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-colors text-sm"
                placeholder="tu@email.com"
              />
            </div>
          </div>

          {/* Mensaje */}
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-foreground">
              Mensaje *
            </label>
            <textarea
              id="message"
              required
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              rows={4}
              className="w-full px-3 py-2.5 border border-border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none text-sm"
              placeholder="Cuéntanos tu experiencia, sugerencias o lo que consideres importante..."
            />
            <p className="text-xs text-muted-foreground text-right">
              {formData.message.length}/500
            </p>
          </div>

          {/* Permiso de contacto */}
          <div className="flex items-start gap-3 py-2">
            <div className="flex h-5 items-center">
                <input
                    id="contactPermission"
                    type="checkbox"
                    checked={formData.contactPermission}
                    onChange={(e) => setFormData(prev => ({ ...prev, contactPermission: e.target.checked }))}
                    className="h-5 w-5 rounded border-border text-primary focus:ring-primary"
                />
            </div>
            <label htmlFor="contactPermission" className="text-xs text-muted-foreground leading-tight pt-0.5">
              Acepto que me contacten para dar seguimiento a este comentario si es necesario.
            </label>
          </div>

          {/* Botón de envío */}
          <div className="pt-2">
            <motion.button
              type="submit"
              disabled={isSubmitting || !formData.name || !formData.email || !formData.message}
              className="w-full bg-primary text-primary-foreground py-3.5 px-4 rounded-xl font-bold text-sm sm:text-base hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/20"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                  />
                  Enviando...
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Send className="h-4 w-4" />
                  Enviar Mensaje
                </div>
              )}
            </motion.button>
          </div>
        </form>
      </div>
    </div>
  );
}
