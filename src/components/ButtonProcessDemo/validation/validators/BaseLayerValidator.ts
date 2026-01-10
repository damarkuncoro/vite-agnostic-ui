// =================================================================
// BASE LAYER VALIDATOR
// Validates domain entities and business logic
// =================================================================

import { LayerValidator } from './LayerValidator'
import type { ValidationResult } from '../../types'

/**
 * Base Layer Validator
 * Validates domain entities, business logic, and core functionality
 */
export class BaseLayerValidator extends LayerValidator {
  async validate(): Promise<ValidationResult> {
    try {
      const { ButtonBase, resolveButtonProps, validateButtonProperties } = await import('@damarkuncoro/agnostic-ui-base-button')

      const testProps = { type: 'primary', size: 'md' }
      const resolved = resolveButtonProps(testProps)
      const validation = validateButtonProperties(testProps)

      const details = [
        `✓ ButtonBase: ${ButtonBase ? 'Available' : 'Missing'}`,
        `✓ resolveButtonProps: ${typeof resolveButtonProps === 'function' ? 'Function' : 'Not a function'}`,
        `✓ validateButtonProperties: ${typeof validateButtonProperties === 'function' ? 'Function' : 'Not a function'}`,
        `✓ Props resolution: ${resolved ? 'Working' : 'Failed'}`,
        `✓ Props validation: ${validation.isValid ? 'Passed' : 'Failed'}`
      ]

      if (resolved && validation.isValid) {
        this.logMessage("✅ Base layer entities validated")
        return {
          isValid: true,
          message: "Base layer domain entities are working correctly",
          details
        }
      } else {
        const issues = []
        if (!resolved) issues.push("Props resolution failed")
        if (!validation.isValid) issues.push(`Validation errors: ${validation.errors?.join(', ') || 'Unknown'}`)

        const errorMsg = `Base layer validation issues: ${issues.join(', ')}`
        this.logMessage(`❌ Base layer validation failed: ${errorMsg}`)
        return {
          isValid: false,
          message: "Base layer validation failed",
          error: errorMsg,
          details: [
            "Issues found in @damarkuncoro/agnostic-ui-base-button:",
            ...details.map(d => d.replace('✓', validation.isValid ? '✓' : '✗')),
            "",
            "Common issues:",
            "• Package not built or installed correctly",
            "• Missing exports in base-button package",
            "• Domain entities not properly implemented"
          ]
        }
      }
    } catch (error) {
      const errorMsg = `Failed to import base layer: ${error.message}`
      this.logMessage(`❌ Base layer validation failed: ${errorMsg}`)
      return {
        isValid: false,
        message: "Base layer validation failed",
        error: errorMsg,
        details: [
          "Cannot import @damarkuncoro/agnostic-ui-base-button",
          "Check if package is installed and built correctly",
          `Error: ${error.message}`,
          "",
          "Possible solutions:",
          "• Run 'npm run build' in base-button package",
          "• Check package.json exports",
          "• Verify TypeScript compilation"
        ]
      }
    }
  }
}