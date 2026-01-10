// =================================================================
// CONTRACT LAYER VALIDATOR
// Validates contract types and interfaces
// =================================================================

import { LayerValidator } from './LayerValidator'
import type { ValidationResult } from '../../types'

/**
 * Contract Layer Validator
 * Validates TypeScript contract types and interfaces
 */
export class ContractLayerValidator extends LayerValidator {
  async validate(): Promise<ValidationResult> {
    try {
      const contractModule = await import('@damarkuncoro/agnostic-ui-contract-core')
      const requiredExports = [
        'UiButtonSize',
        'UiButtonIntent',
        'UiButtonTone',
        'UiButtonEmphasis'
      ]

      const missingExports = requiredExports.filter(exportName => !(exportName in contractModule))
      const hasRequiredExports = missingExports.length === 0

      if (hasRequiredExports) {
        this.logMessage("✅ Contract types validated")
        return {
          isValid: true,
          message: "All required contract types are available",
          details: requiredExports.map(exp => `✓ ${exp}`)
        }
      } else {
        const errorMsg = `Missing required exports: ${missingExports.join(', ')}`
        this.logMessage(`❌ Contract validation failed: ${errorMsg}`)
        return {
          isValid: false,
          message: "Contract layer validation failed",
          error: errorMsg,
          details: [
            "Required exports not found in @damarkuncoro/agnostic-ui-contract-core",
            ...missingExports.map(exp => `✗ ${exp}`),
            "Available exports: " + Object.keys(contractModule).join(', ')
          ]
        }
      }
    } catch (error) {
      const errorMsg = `Failed to import contract module: ${error.message}`
      this.logMessage(`❌ Contract validation failed: ${errorMsg}`)
      return {
        isValid: false,
        message: "Contract layer validation failed",
        error: errorMsg,
        details: [
          "Cannot import @damarkuncoro/agnostic-ui-contract-core",
          "Check if package is installed and built correctly",
          `Error: ${error.message}`
        ]
      }
    }
  }
}