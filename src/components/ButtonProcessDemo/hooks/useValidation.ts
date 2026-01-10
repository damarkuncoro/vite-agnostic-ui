// =================================================================
// USE VALIDATION HOOK
// Custom hook for validation state management
// =================================================================

import { useState, useEffect } from 'react'
import type { ValidationResult } from '../types'
import { ValidatorFactory } from '../validation'
import { PROCESS_STEP_CONFIGS } from '../config'

/**
 * Custom hook for managing validation state and logic
 * Follows Single Responsibility Principle - handles only validation concerns
 */
export function useValidation() {
  const [validationResults, setValidationResults] = useState<Record<string, ValidationResult>>({})
  const [processLogs, setProcessLogs] = useState<string[]>([])

  // DRY: Centralized logging function
  const addLog = (message: string) => {
    setProcessLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`])
  }

  // DRY: Process steps generated from configuration (eliminates code duplication)
  const processSteps = PROCESS_STEP_CONFIGS.map(config => ({
    ...config,
    validation: async () => {
      const validator = ValidatorFactory.createValidator(config.validatorType, addLog)
      return validator.validate()
    }
  }))

  const runValidation = async (stepIndex: number) => {
    const step = processSteps[stepIndex]
    if (step.validation) {
      const result = await step.validation()
      setValidationResults(prev => ({
        ...prev,
        [stepIndex]: result
      }))
    }
  }

  const runAllValidations = async () => {
    setValidationResults({})
    setProcessLogs([])

    for (let i = 0; i < processSteps.length; i++) {
      await runValidation(i)
      // Small delay for visual feedback
      await new Promise(resolve => setTimeout(resolve, 500))
    }
  }

  // Auto-run validations on mount
  useEffect(() => {
    runAllValidations()
  }, [])

  return {
    processSteps,
    validationResults,
    processLogs,
    runValidation,
    runAllValidations
  }
}