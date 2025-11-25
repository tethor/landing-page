"use client";

import * as React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Star, StarIcon, MessageSquare, X } from "lucide-react";

interface FeedbackFormData {
  name: string;
  email: string;
  rating: number;
  type: 'suggestion' | 'complaint' | 'praise' | 'other';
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
    rating: 0,
    type: 'suggestion',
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
          rating: 0,
          type: 'suggestion',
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

  const handleRating = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }));
  };

  const handleTypeChange = (type: string) => {
    setFormData(prev => ({ ...prev, type: type as FeedbackFormData['type'] }));
  };

  if (submitStatus === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-[400px] flex flex-col items-center justify-center text-center p-8"
      >
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-4">
          <Send className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          ¡Gracias por tu feedback!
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
    <div className="bg-background">
      {/* Encabezado */}
      <div className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Cuéntanos tu experiencia
              </h2>
              <p className="text-sm text-muted-foreground">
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

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Nombre */}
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
            className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            placeholder="Tu nombre"
          />
        </div>

        {/* Email */}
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
            className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            placeholder="tu@email.com"
          />
        </div>

        {/* Calificación */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Calificación *
          </label>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleRating(star)}
                className="transition-colors hover:scale-110"
              >
                {star <= formData.rating ? (
                  <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                ) : (
                  <StarIcon className="h-6 w-6 text-muted-foreground" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tipo de feedback */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Tipo de feedback *
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: 'suggestion', label: 'Sugerencia' },
              { value: 'complaint', label: 'Queja' },
              { value: 'praise', label: 'Alabanza' },
              { value: 'other', label: 'Otro' }
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleTypeChange(option.value)}
                className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                  formData.type === option.value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-muted/50 text-foreground hover:bg-muted/80'
                }`}
              >
                {option.label}
              </button>
            ))}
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
            className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none"
            placeholder="Cuéntanos tu experiencia, sugerencias o lo que consideres importante..."
          />
          <p className="text-xs text-muted-foreground">
            {formData.message.length}/500 caracteres
          </p>
        </div>

        {/* Permiso de contacto */}
        <div className="flex items-center gap-2">
          <input
            id="contactPermission"
            type="checkbox"
            checked={formData.contactPermission}
            onChange={(e) => setFormData(prev => ({ ...prev, contactPermission: e.target.checked }))}
            className="w-4 h-4 border-border rounded text-primary focus:ring-primary"
          />
          <label htmlFor="contactPermission" className="text-sm text-foreground">
            Puedes contactarme para seguir este asunto
          </label>
        </div>

        {/* Botón de envío */}
        <motion.button
          type="submit"
          disabled={isSubmitting || !formData.name || !formData.email || !formData.rating || !formData.message}
          className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 active:scale-95"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full"
              />
              Enviando...
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <Send className="h-4 w-4" />
              Enviar Comentario
            </div>
          )}
        </motion.button>
      </form>
    </div>
  );
}