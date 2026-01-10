// =================================================================
// BUTTON PROCESS DEMO COMPONENT
// Main React component using modular architecture
// =================================================================

import React, { useState } from 'react'
import { UiProvider, Button } from '@damarkuncoro/agnostic-ui-provider-react'
import { themeCore } from '@damarkuncoro/agnostic-ui-theme-core'
import './styles/ButtonProcessDemo.css'

// Import modular components
import { useValidation } from './hooks'
import { BUTTON_VARIANTS } from './config'
import type { ValidationResult } from './types'

/**
 * Comprehensive Button Process Demo
 * Menampilkan proses lengkap dari Contract → Base → Theme → Skin → Provider → Render
 * Implements DRY and SOLID principles with modular architecture
 */
function ButtonProcessDemo() {
  const [currentStep, setCurrentStep] = useState(0)
  const { processSteps, validationResults, processLogs, runValidation, runAllValidations } = useValidation()

  return (
    <UiProvider theme={themeCore}>
      <div className="button-process-demo">
        <div className="demo-header">
          <h1>🔬 Button Process Demo</h1>
          <p>Complete pipeline dari Contract → Base → Theme → Skin → Provider → Render</p>
          <button
            className="validate-all-btn"
            onClick={runAllValidations}
          >
            🔄 Run All Validations
          </button>
        </div>

        <div className="process-flow">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className={`process-step ${currentStep === index ? 'active' : ''} ${validationResults[index]?.isValid === true ? 'valid' : validationResults[index]?.isValid === false ? 'invalid' : ''}`}
              onClick={() => setCurrentStep(index)}
            >
              <div className="step-header">
                <h3>{step.title}</h3>
                <div className="validation-status">
                  {validationResults[index]?.isValid === true && <span>✅ Valid</span>}
                  {validationResults[index]?.isValid === false && <span>❌ Invalid</span>}
                  {validationResults[index] === undefined && <span>⏳ Pending</span>}
                </div>
              </div>
              <p>{step.description}</p>
              <div className="packages">
                <strong>Packages:</strong>
                <ul>
                  {step.packages.map(pkg => (
                    <li key={pkg}>{pkg}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="demo-content">
          <div className="current-step-details">
            <h2>{processSteps[currentStep]?.title}</h2>
            <p>{processSteps[currentStep]?.description}</p>

            <div className="step-validation">
              <button
                onClick={() => runValidation(currentStep)}
                className="validate-step-btn"
              >
                🔍 Validate This Step
              </button>
              <div className="validation-result">
                Status: {
                  validationResults[currentStep]?.isValid === true ? '✅ PASSED' :
                  validationResults[currentStep]?.isValid === false ? '❌ FAILED' :
                  '⏳ NOT TESTED'
                }
              </div>
              {validationResults[currentStep]?.isValid === false && (
                <div className="validation-details">
                  <h4>❌ Failure Details:</h4>
                  <p><strong>Error:</strong> {validationResults[currentStep]?.error}</p>
                  <p><strong>Message:</strong> {validationResults[currentStep]?.message}</p>
                  {validationResults[currentStep]?.details && (
                    <div className="error-details">
                      <strong>Details:</strong>
                      <ul>
                        {validationResults[currentStep].details.map((detail, idx) => (
                          <li key={idx}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              {validationResults[currentStep]?.isValid === true && validationResults[currentStep]?.details && (
                <div className="validation-details success">
                  <h4>✅ Success Details:</h4>
                  <ul>
                    {validationResults[currentStep].details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="button-showcase">
            <h2>🎯 Generated Buttons</h2>
            <p>Buttons rendered menggunakan pipeline lengkap dengan theme integration</p>

            <div className="button-grid">
              {BUTTON_VARIANTS.map((variant, index) => (
                <div key={index} className="button-item">
                  <div className="button-info">
                    <code>
                      intent="{variant.intent}"<br/>
                      tone="{variant.tone}"<br/>
                      emphasis="{variant.emphasis}"<br/>
                      size="{variant.size}"
                    </code>
                  </div>
                  <Button
                    intent={variant.intent as any}
                    tone={variant.tone as any}
                    emphasis={variant.emphasis as any}
                    size={variant.size as any}
                  >
                    {variant.intent} {variant.size}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="process-logs">
            <h2>📋 Process Logs</h2>
            <div className="logs-container">
              {processLogs.map((log, index) => (
                <div key={index} className="log-entry">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="architecture-diagram">
          <h2>🏗️ Architecture Overview</h2>
          <div className="diagram">
            <pre>{`
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   CONTRACT      │ -> │     BASE        │ -> │     THEME       │
│   Layer         │    │   Layer         │    │   Layer         │
│                 │    │                 │    │                 │
│ • TypeScript    │    │ • Domain Entities│    │ • Design Tokens │
│ • Interfaces    │    │ • Business Logic│    │ • Color Palette │
│ • Contracts     │    │ • Validation    │    │ • Typography    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        ↓                       ↓                       ↓
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    SKIN         │ -> │   PROVIDER      │ -> │    RENDER       │
│   Layer         │    │   Layer         │    │   Layer         │
│                 │    │                 │    │                 │
│ • CSS Classes   │    │ • React Context │    │ • DOM Elements  │
│ • Theme Vars    │    │ • Components    │    │ • Styled Output │
│ • Tailwind      │    │ • Props Mapping │    │ • Interactions  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
            `}</pre>
          </div>
        </div>
      </div>
    </UiProvider>
  )
}

export default ButtonProcessDemo