// =================================================================
// BASE LAYER VALIDATOR
// Abstract base class for all layer validators (SOLID: Liskov Substitution)
// =================================================================

import type { ValidationResult } from '../../types'

/**
 * Abstract base class for layer validators
 * Follows Single Responsibility Principle - each validator validates one layer
 * Follows Open/Closed Principle - extensible without modification
 */
export abstract class LayerValidator {
  protected logMessage: (message: string) => void

  constructor(logMessage: (message: string) => void) {
    this.logMessage = logMessage
  }

  /**
   * Abstract method to be implemented by concrete validators
   * Each validator returns detailed ValidationResult
   */
  abstract validate(): Promise<ValidationResult>
}