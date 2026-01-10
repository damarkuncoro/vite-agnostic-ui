// =================================================================
// SKIN LAYER VALIDATOR
// Validates CSS generation and styling system
// =================================================================

import { LayerValidator } from './LayerValidator'
import type { ValidationResult } from '../../types'
import { themeCore } from '@damarkuncoro/agnostic-ui-theme-core'

/**
 * Skin Layer Validator
 * Validates CSS generation, theme variables, and styling system
 */
export class SkinLayerValidator extends LayerValidator {
  async validate(): Promise<ValidationResult> {
    try {
      const { createButtonSkin, applyTheme } = await import('@damarkuncoro/agnostic-ui-skin-tailwind')

      const skin = createButtonSkin(themeCore)
      const cssVars = applyTheme(themeCore)

      const testProps = {
        variant: { size: 'md', intent: 'primary', tone: 'solid', emphasis: 'medium' },
        disabled: false,
        loading: false
      }
      const classes = skin(testProps)

      const details = [
        `✓ createButtonSkin function: ${typeof createButtonSkin === 'function' ? 'Available' : 'Missing'}`,
        `✓ applyTheme function: ${typeof applyTheme === 'function' ? 'Available' : 'Missing'}`,
        `✓ Skin creation: ${skin ? 'Successful' : 'Failed'}`,
        `✓ CSS variables generation: ${cssVars ? 'Working' : 'Failed'}`,
        `✓ Class generation: ${classes && typeof classes === 'string' ? 'Working' : 'Failed'}`
      ]

      if (skin && cssVars && classes && typeof classes === 'string') {
        this.logMessage("✅ Skin layer CSS generation validated")
        return {
          isValid: true,
          message: "Skin layer is generating CSS classes and variables correctly",
          details
        }
      } else {
        const issues = []
        if (!skin) issues.push("Skin creation failed")
        if (!cssVars) issues.push("CSS variables generation failed")
        if (!classes || typeof classes !== 'string') issues.push("Class generation failed")

        const errorMsg = `Skin layer issues: ${issues.join(', ')}`
        this.logMessage(`❌ Skin layer validation failed: ${errorMsg}`)
        return {
          isValid: false,
          message: "Skin layer validation failed",
          error: errorMsg,
          details: [
            "Issues found in @damarkuncoro/agnostic-ui-skin-tailwind:",
            ...details.map(d => d.replace('✓', (skin && cssVars && classes) ? '✓' : '✗')),
            "",
            "Common issues:",
            "• Theme not compatible with skin system",
            "• Missing Tailwind CSS classes",
            "• Skin creation function errors",
            "• CSS variable generation problems"
          ]
        }
      }
    } catch (error) {
      const errorMsg = `Failed to import skin layer: ${error.message}`
      this.logMessage(`❌ Skin layer validation failed: ${errorMsg}`)
      return {
        isValid: false,
        message: "Skin layer validation failed",
        error: errorMsg,
        details: [
          "Cannot import @damarkuncoro/agnostic-ui-skin-tailwind",
          "Check if package is installed and built correctly",
          `Error: ${error.message}`,
          "",
          "Possible solutions:",
          "• Run 'npm run build' in skin-tailwind package",
          "• Check Tailwind CSS configuration",
          "• Verify theme compatibility with skin system"
        ]
      }
    }
  }
}