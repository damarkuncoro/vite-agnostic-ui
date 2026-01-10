// =================================================================
// VALIDATOR FACTORY
// Factory for creating layer validators (Dependency Inversion Principle)
// =================================================================

import { LayerValidator } from './validators'
import {
  ContractLayerValidator,
  BaseLayerValidator,
  ThemeLayerValidator,
  SkinLayerValidator,
  ProviderLayerValidator,
  ButtonLayerValidator,
  RenderLayerValidator
} from './validators'

/**
 * Validator Factory
 * Creates appropriate validator instances based on layer type
 * Follows Factory Pattern and Dependency Inversion Principle
 */
export class ValidatorFactory {
  /**
   * Creates a validator instance for the specified layer type
   */
  static createValidator(type: string, logMessage: (message: string) => void): LayerValidator {
    switch (type) {
      case 'contract':
        return new ContractLayerValidator(logMessage)
      case 'base':
        return new BaseLayerValidator(logMessage)
      case 'theme':
        return new ThemeLayerValidator(logMessage)
      case 'skin':
        return new SkinLayerValidator(logMessage)
      case 'provider':
        return new ProviderLayerValidator(logMessage)
      case 'button':
        return new ButtonLayerValidator(logMessage)
      case 'render':
        return new RenderLayerValidator(logMessage)
      default:
        throw new Error(`Unknown validator type: ${type}`)
    }
  }
}