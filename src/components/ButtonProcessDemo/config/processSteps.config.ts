// =================================================================
// PROCESS STEPS CONFIGURATION
// DRY: Centralized configuration for process steps
// =================================================================

import type { ProcessStepConfig } from '../types'

/**
 * Process Steps Configuration
 * Defines all validation steps in the button rendering pipeline
 * Follows DRY principle - single source of truth for step definitions
 */
export const PROCESS_STEP_CONFIGS: ProcessStepConfig[] = [
  {
    title: "🎯 CONTRACT LAYER",
    description: "Interface contracts dan type definitions",
    packages: ["@damarkuncoro/agnostic-ui-contract-core"],
    validatorType: "contract"
  },
  {
    title: "🏗️ BASE LAYER",
    description: "Domain entities dan business logic",
    packages: ["@damarkuncoro/agnostic-ui-base-button"],
    validatorType: "base"
  },
  {
    title: "🎨 THEME LAYER",
    description: "Design tokens dan theme management",
    packages: ["@damarkuncoro/agnostic-ui-theme-core"],
    validatorType: "theme"
  },
  {
    title: "🎭 SKIN LAYER",
    description: "CSS generation dan styling system",
    packages: ["@damarkuncoro/agnostic-ui-skin-tailwind"],
    validatorType: "skin"
  },
  {
    title: "⚛️ PROVIDER LAYER",
    description: "React components dan context",
    packages: ["@damarkuncoro/agnostic-ui-provider-react"],
    validatorType: "provider"
  },
  {
    title: "🔘 BUTTON LAYER",
    description: "Final button component integration",
    packages: ["@damarkuncoro/agnostic-ui-provider-react"],
    validatorType: "button"
  },
  {
    title: "🎨 FINAL RENDER",
    description: "Complete button rendering dengan theme",
    packages: ["All packages integrated"],
    validatorType: "render"
  }
]