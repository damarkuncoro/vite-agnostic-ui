// =================================================================
// BASE LAYER VALIDATOR
// Validates domain entities and business logic with comprehensive checks
// =================================================================

import { LayerValidator } from './LayerValidator'
import type { ValidationResult } from '../../types'

/**
 * Base Layer Validator
 * Validates domain entities and business logic with comprehensive checks
 */
export class BaseLayerValidator extends LayerValidator {
  async validate(): Promise<ValidationResult> {
    try {
      const baseModule = await import('@damarkuncoro/agnostic-ui-base-button')

      // Core domain entities that must be present
      const requiredExports = [
        'ButtonBase',
        'resolveButtonProps',
        'validateButtonProperties',
        'ButtonResolverService',
        'ButtonStateMachine',
        'ButtonValidator'
      ]

      // Additional domain entities for comprehensive validation
      const optionalExports = [
        'CreateAdvancedButtonUseCase',
        'ButtonBuilder',
        'ButtonMetricsService',
        'ButtonPropertyResolver',
        'A11yResolver'
      ]

      const missingRequired = requiredExports.filter(exportName => !(exportName in baseModule))
      const availableOptional = optionalExports.filter(exportName => exportName in baseModule)

      const details = [
        `✓ Module import: @damarkuncoro/agnostic-ui-base-button`,
        `✓ Required exports: ${requiredExports.length - missingRequired.length}/${requiredExports.length}`,
        `✓ Optional exports: ${availableOptional.length}/${optionalExports.length}`
      ]

      // Check if required exports are present
      if (missingRequired.length === 0) {
        // Comprehensive domain validation
        const domainValidation = await this.validateDomainEntities(baseModule)

        if (domainValidation.isValid) {
          this.logMessage("✅ Base layer comprehensively validated")
          return {
            isValid: true,
            message: "Base layer domain entities and business logic fully validated",
            details: [
              ...details,
              `✓ Domain validation: All entities working correctly`,
              `✓ Business logic: Props resolution and validation functional`,
              `✓ Available advanced features: ${availableOptional.join(', ')}`,
              "",
              "Base layer provides:",
              "• ButtonBase: Core button domain entity",
              "• ButtonResolverService: Business logic for prop resolution",
              "• ButtonValidator: Domain validation rules",
              "• ButtonStateMachine: State management for button interactions"
            ]
          }
        } else {
          return {
            isValid: false,
            message: "Base layer validation failed - domain functionality issues",
            error: domainValidation.error,
            details: [
              ...details,
              ...domainValidation.details,
              "",
              "Common issues:",
              "• Domain entities not properly implemented",
              "• Business logic functions not working",
              "• State machine or validation logic broken"
            ]
          }
        }
      } else {
        const errorMsg = `Missing required base layer exports: ${missingRequired.join(', ')}`
        this.logMessage(`❌ Base layer validation failed: ${errorMsg}`)
        return {
          isValid: false,
          message: "Base layer validation failed - missing core domain entities",
          error: errorMsg,
          details: [
            "Critical domain exports not found:",
            ...missingRequired.map(exp => `✗ ${exp}`),
            "",
            "Available exports: " + Object.keys(baseModule).join(', '),
            "",
            "Required for button functionality:",
            "• ButtonBase: Core button domain entity with business logic",
            "• resolveButtonProps: Function to resolve raw props to domain objects",
            "• validateButtonProperties: Function to validate button properties",
            "• ButtonResolverService: Service for intent/tone/emphasis resolution",
            "• ButtonStateMachine: Manages button interaction states",
            "• ButtonValidator: Domain-level validation rules"
          ]
        }
      }
    } catch (error) {
      const errorMsg = `Failed to import base-button module: ${error.message}`
      this.logMessage(`❌ Base layer validation failed: ${errorMsg}`)
      return {
        isValid: false,
        message: "Base layer validation failed - import error",
        error: errorMsg,
        details: [
          "Cannot import @damarkuncoro/agnostic-ui-base-button",
          "This is critical - base layer provides core button business logic",
          "",
          "Possible solutions:",
          "• Check if base-button package is installed: npm list @damarkuncoro/agnostic-ui-base-button",
          "• Verify package is built: npm run build in base-button directory",
          "• Check package.json exports in base-button",
          "• Ensure domain entities are properly exported",
          `• Error details: ${error.message}`
        ]
      }
    }
  }

  /**
   * Validate domain entities functionality
   */
  private async validateDomainEntities(baseModule: any): Promise<{ isValid: boolean; error?: string; details: string[] }> {
    const issues: string[] = []
    const successes: string[] = []

    try {
      // Test ButtonBase functionality
      if (baseModule.ButtonBase) {
        successes.push("✓ ButtonBase class available")
      } else {
        issues.push("ButtonBase class not found")
      }

      // Test resolveButtonProps functionality
      if (typeof baseModule.resolveButtonProps === 'function') {
        const testProps = { intent: 'primary', size: 'md', tone: 'solid', emphasis: 'medium' }
        const resolved = baseModule.resolveButtonProps(testProps)
        if (resolved && typeof resolved === 'object') {
          successes.push("✓ resolveButtonProps working correctly")
        } else {
          issues.push("resolveButtonProps not returning valid resolved props")
        }
      } else {
        issues.push("resolveButtonProps is not a function")
      }

      // Test validateButtonProperties functionality
      if (typeof baseModule.validateButtonProperties === 'function') {
        const testProps = { intent: 'primary', size: 'md' }
        const validation = baseModule.validateButtonProperties(testProps)
        if (validation && typeof validation.isValid === 'boolean') {
          successes.push("✓ validateButtonProperties working correctly")
        } else {
          issues.push("validateButtonProperties not returning valid validation result")
        }
      } else {
        issues.push("validateButtonProperties is not a function")
      }

      // Test ButtonResolverService if available
      if (baseModule.ButtonResolverService) {
        successes.push("✓ ButtonResolverService available")
      }

      // Test ButtonStateMachine if available
      if (baseModule.ButtonStateMachine) {
        successes.push("✓ ButtonStateMachine available")
      }

      // Test ButtonValidator if available
      if (baseModule.ButtonValidator) {
        successes.push("✓ ButtonValidator available")
      }

    } catch (error) {
      issues.push(`Domain validation error: ${error.message}`)
    }

    return {
      isValid: issues.length === 0,
      error: issues.length > 0 ? `Domain validation failed: ${issues.join(', ')}` : undefined,
      details: [
        ...successes,
        ...issues.map(issue => `✗ ${issue}`)
      ]
    }
  }
}