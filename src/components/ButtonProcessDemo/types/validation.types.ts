// =================================================================
// VALIDATION TYPES
// Type definitions for validation system
// =================================================================

// Detailed validation result interface
export interface ValidationResult {
  isValid: boolean
  message: string
  details?: string[]
  error?: string
}

// Process step configuration interface
export interface ProcessStepConfig {
  title: string
  description: string
  packages: string[]
  validatorType: string
}

// Button variant configuration
export interface ButtonVariant {
  intent: string
  tone: string
  emphasis: string
  size: string
}