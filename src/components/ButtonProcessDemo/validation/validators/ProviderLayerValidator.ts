// =================================================================
// PROVIDER LAYER VALIDATOR
// Validates React components and context
// =================================================================

import { LayerValidator } from './LayerValidator'
import type { ValidationResult } from '../../types'

/**
 * Provider Layer Validator
 * Validates React components, context providers, and component integration
 */
export class ProviderLayerValidator extends LayerValidator {
  async validate(): Promise<ValidationResult> {
    try {
      const { UiProvider, Button } = await import('@damarkuncoro/agnostic-ui-provider-react')

      const details = [
        `✓ UiProvider component: ${UiProvider && typeof UiProvider === 'function' ? 'Available' : 'Missing/Not a function'}`,
        `✓ Button component: ${Button && typeof Button === 'function' ? 'Available' : 'Missing/Not a function'}`,
        `✓ React compatibility: ${typeof UiProvider === 'function' && typeof Button === 'function' ? 'Compatible' : 'Incompatible'}`
      ]

      if (UiProvider && Button && typeof UiProvider === 'function' && typeof Button === 'function') {
        this.logMessage("✅ Provider layer components validated")
        return {
          isValid: true,
          message: "Provider layer React components are available and functional",
          details
        }
      } else {
        const issues = []
        if (!UiProvider || typeof UiProvider !== 'function') issues.push("UiProvider component issue")
        if (!Button || typeof Button !== 'function') issues.push("Button component issue")

        const errorMsg = `Provider layer issues: ${issues.join(', ')}`
        this.logMessage(`❌ Provider layer validation failed: ${errorMsg}`)
        return {
          isValid: false,
          message: "Provider layer validation failed",
          error: errorMsg,
          details: [
            "Issues found in @damarkuncoro/agnostic-ui-provider-react:",
            ...details.map(d => d.replace('✓', (UiProvider && Button) ? '✓' : '✗')),
            "",
            "Common issues:",
            "• React components not properly exported",
            "• Missing default exports",
            "• TypeScript compilation errors",
            "• React version compatibility issues"
          ]
        }
      }
    } catch (error) {
      const errorMsg = `Failed to import provider layer: ${error.message}`
      this.logMessage(`❌ Provider layer validation failed: ${errorMsg}`)
      return {
        isValid: false,
        message: "Provider layer validation failed",
        error: errorMsg,
        details: [
          "Cannot import @damarkuncoro/agnostic-ui-provider-react",
          "Check if package is installed and built correctly",
          `Error: ${error.message}`,
          "",
          "Possible solutions:",
          "• Run 'npm run build' in provider-react package",
          "• Check React version compatibility",
          "• Verify component exports in package.json"
        ]
      }
    }
  }
}