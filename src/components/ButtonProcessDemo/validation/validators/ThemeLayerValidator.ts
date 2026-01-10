// =================================================================
// THEME LAYER VALIDATOR
// Validates design tokens and theme management
// =================================================================

import { LayerValidator } from './LayerValidator'
import type { ValidationResult } from '../../types'
import { themeCore } from '@damarkuncoro/agnostic-ui-theme-core'

/**
 * Theme Layer Validator
 * Validates design tokens, theme structure, and theme management
 */
export class ThemeLayerValidator extends LayerValidator {
  async validate(): Promise<ValidationResult> {
    try {
      const { Theme, validateTheme } = await import('@damarkuncoro/agnostic-ui-theme-core')

      const themeValidation = validateTheme(themeCore)
      const themeCreation = Theme.createDefault()

      const details = [
        `✓ Theme class: ${Theme ? 'Available' : 'Missing'}`,
        `✓ validateTheme function: ${typeof validateTheme === 'function' ? 'Function' : 'Not a function'}`,
        `✓ Theme validation: ${themeValidation ? 'Passed' : 'Failed'}`,
        `✓ Default theme creation: ${themeCreation ? 'Successful' : 'Failed'}`,
        `✓ Theme structure check: ${themeCore && themeCore.version ? 'Valid' : 'Invalid'}`
      ]

      if (themeValidation && themeCreation) {
        this.logMessage("✅ Theme layer tokens validated")
        return {
          isValid: true,
          message: "Theme layer is working correctly with valid tokens and structure",
          details
        }
      } else {
        const issues = []
        if (!themeValidation) issues.push("Theme validation failed")
        if (!themeCreation) issues.push("Default theme creation failed")

        const errorMsg = `Theme layer issues: ${issues.join(', ')}`
        this.logMessage(`❌ Theme layer validation failed: ${errorMsg}`)
        return {
          isValid: false,
          message: "Theme layer validation failed",
          error: errorMsg,
          details: [
            "Issues found in @damarkuncoro/agnostic-ui-theme-core:",
            ...details.map(d => d.replace('✓', (themeValidation && themeCreation) ? '✓' : '✗')),
            "",
            "Common issues:",
            "• Theme tokens not properly structured",
            "• Missing color palette or typography scales",
            "• Theme validation logic errors",
            "• Factory method not working correctly"
          ]
        }
      }
    } catch (error) {
      const errorMsg = `Failed to import theme layer: ${error.message}`
      this.logMessage(`❌ Theme layer validation failed: ${errorMsg}`)
      return {
        isValid: false,
        message: "Theme layer validation failed",
        error: errorMsg,
        details: [
          "Cannot import @damarkuncoro/agnostic-ui-theme-core",
          "Check if package is installed and built correctly",
          `Error: ${error.message}`,
          "",
          "Possible solutions:",
          "• Run 'npm run build' in theme-core package",
          "• Check theme token structure",
          "• Verify Theme.createDefault() implementation"
        ]
      }
    }
  }
}