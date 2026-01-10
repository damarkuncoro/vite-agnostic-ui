// =================================================================
// BUTTON VARIANTS CONFIGURATION
// DRY: Centralized configuration for button variants
// =================================================================

import type { ButtonVariant } from '../types'

/**
 * Button Variants Configuration
 * Defines all button variants used in the demo
 * Follows DRY principle - single source of truth for variant definitions
 */
export const BUTTON_VARIANTS: ButtonVariant[] = [
  { intent: 'primary', tone: 'solid', emphasis: 'medium', size: 'md' },
  { intent: 'secondary', tone: 'outline', emphasis: 'high', size: 'lg' },
  { intent: 'success', tone: 'ghost', emphasis: 'low', size: 'sm' },
  { intent: 'danger', tone: 'solid', emphasis: 'high', size: 'xl' }
]