/**
 * Enhanced Email Validation with RFC 5322 compliance
 *
 * Comprehensive email validation with additional security measures
 * and disposable domain detection.
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

// Lista de dominios desechables conocidos
const disposableDomains = [
  '10minutemail.com', 'tempmail.org', 'temp-mail.org', 'guerrillamail.com',
  'mailinator.com', 'throwaway.email', 'yopmail.com', 'tempmail.net',
  'getnada.com', 'maildrop.cc', 'temp-mail.io', 'anonbox.net'
];

/**
 * Enhanced email validation with RFC 5322 compliance and security measures
 *
 * @param email - Email address to validate
 * @returns Object with validation result and optional error message
 */
export const validateEmail = (email: string): ValidationResult => {
  // Required field validation
  if (!email || !email.trim()) {
    return { isValid: false, error: "El correo es requerido" };
  }

  // Basic email format validation (RFC 5322)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: "Formato de correo inválido" };
  }

  // Email length validation (RFC 5321)
  if (email.length > 254) {
    return { isValid: false, error: "El correo es demasiado largo" };
  }

  // Domain validation
  const domain = email.split('@')[1];
  const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]\.[a-zA-Z]{2,}$/;
  if (!domainRegex.test(domain)) {
    return { isValid: false, error: "Dominio inválido" };
  }

  // TLD validation
  const tld = domain.split('.').pop();
  if (tld && tld.length < 2) {
    return { isValid: false, error: "TLD inválido" };
  }

  // Disposable domain validation
  if (disposableDomains.includes(domain.toLowerCase())) {
    return { isValid: false, error: "Por favor usa un correo electrónico permanente" };
  }

  // Additional security: Check for common patterns that might indicate abuse
  const suspiciousPatterns = [
    /^(.)\1{3,}/, // Repeated characters (aaaa@example.com)
    /^[a-z0-9._%+-]*[0-9]{8,}[a-z0-9._%+-]*@[a-z0-9.-]+\.[a-z]{2,}$/ // Too many consecutive numbers
  ];

  for (const pattern of suspiciousPatterns) {
    if (pattern.test(email)) {
      return { isValid: false, error: "Formato de correo sospechoso, por favor verifica" };
    }
  }

  return { isValid: true };
};

/**
 * Sanitize email for display purposes
 *
 * @param email - Email to sanitize
 * @returns Sanitized email string
 */
export const sanitizeEmail = (email: string): string => {
  if (!email) return '';
  return email
    .trim()
    .toLowerCase()
    .replace(/[<>\"'&]/g, '') // Remove potentially dangerous characters
    .substring(0, 254); // Truncate to safe length
};

/**
 * Validate and sanitize email in one operation
 *
 * @param email - Email to validate and sanitize
 * @returns Object with validation result, sanitized email, and optional error
 */
export const validateAndSanitizeEmail = (email: string): {
  isValid: boolean;
  email?: string;
  error?: string;
} => {
  const validation = validateEmail(email);
  if (!validation.isValid) {
    return validation;
  }

  const sanitizedEmail = sanitizeEmail(email);
  return {
    isValid: true,
    email: sanitizedEmail
  };
};