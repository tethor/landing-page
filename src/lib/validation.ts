/**
 * Enhanced Email Validation
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  email?: string;
}

const disposableDomains = [
  '10minutemail.com', 'tempmail.org', 'temp-mail.org', 'guerrillamail.com',
  'mailinator.com', 'throwaway.email', 'yopmail.com', 'tempmail.net'
];

export const validateEmail = (email: string): ValidationResult => {
  if (!email || !email.trim()) {
    return { isValid: false, error: "El correo es requerido" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: "Formato de correo inválido" };
  }

  const domain = email.split('@')[1];
  if (disposableDomains.includes(domain.toLowerCase())) {
    return { isValid: false, error: "Por favor usa un correo electrónico permanente" };
  }

  return { isValid: true };
};

export const sanitizeEmail = (email: string): string => {
  if (!email) return '';
  return email.trim().toLowerCase().substring(0, 254);
};

export const validateAndSanitizeEmail = (email: string): ValidationResult => {
  const validation = validateEmail(email);
  if (!validation.isValid) return validation;
  return { isValid: true, email: sanitizeEmail(email) };
};
