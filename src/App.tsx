import { useState } from 'react'
import { UiProvider, Button } from '@damarkuncoro/agnostic-ui-provider-react'
import { themeCore } from '@damarkuncoro/agnostic-ui-theme-core'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [inputValue, setInputValue] = useState('')

  // Local arrays for demo (normally imported from contract-core)
  const uiSizes = ['xs', 'sm', 'md', 'lg', 'xl']
  const uiIntents = ['primary', 'secondary', 'success', 'danger']

  const currentTheme = {
    ...themeCore,
    tokens: {
      ...themeCore.tokens,
      radius: {
        none: '0',
        sm: '0.125rem',
        md: '0.375rem',
        lg: '0.5rem',
        full: '9999px'
      }
    }
  } // Add missing radius property

  return (
    <UiProvider theme={currentTheme}>
      <div className="app-container">
        <div className="header">
          <h1>🚀 Agnostic UI Demo</h1>
          <p>Framework-agnostic, type-safe component system</p>

          <div className="theme-info">
            <p>Using <strong>Agnostic UI Core Theme</strong> with framework-agnostic design tokens</p>
          </div>
        </div>

        <div className="demo-section">
          <h2>🎯 Button Variants</h2>
          <div className="button-grid">
            {uiIntents.map(intent => (
              <div key={intent} className="button-group">
                <h3>{intent.charAt(0).toUpperCase() + intent.slice(1)}</h3>
                {uiSizes.slice(0, 3).map(size => (
                  <Button
                    key={`${intent}-${size}`}
                    intent={intent as any}
                    size={size as any}
                    onClick={() => setCount(count + 1)}
                  >
                    {intent} {size}
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="demo-section">
          <h2>📝 Text Input Demo</h2>
          <div className="input-demo">
            <input
              type="text"
              placeholder="Type something..."
              value={inputValue}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
              style={{
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.375rem',
                fontSize: '1rem'
              }}
            />
            <p>You typed: <strong>{inputValue}</strong></p>
          </div>
        </div>

        <div className="demo-section">
          <h2>🔢 Interactive Counter</h2>
          <div className="counter-demo">
            <Button
              intent="secondary"
              size="lg"
              onClick={() => setCount(count - 1)}
            >
              - Decrease
            </Button>

            <div className="counter-display">
              <h2>{count}</h2>
              <p>Count Value</p>
            </div>

            <Button
              intent="primary"
              size="lg"
              onClick={() => setCount(count + 1)}
            >
              + Increase
            </Button>
          </div>
        </div>

        <div className="demo-section">
          <h2>ℹ️ System Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <h4>Available Sizes</h4>
              <p>{uiSizes.join(', ')}</p>
            </div>
            <div className="info-item">
              <h4>Available Intents</h4>
              <p>{uiIntents.join(', ')}</p>
            </div>
            <div className="info-item">
              <h4>Current Theme</h4>
              <p>Light (Core Theme)</p>
            </div>
            <div className="info-item">
              <h4>Architecture</h4>
              <p>6-Layer DDD System</p>
            </div>
          </div>
        </div>

        <div className="footer">
          <p>
            Built with <strong>Agnostic UI</strong> - Framework-agnostic, type-safe component system
          </p>
          <p>
            Check out the <a href="https://github.com/damarkuncoro/agnostic-ui-v2" target="_blank" rel="noopener noreferrer">
              documentation
            </a> for more details!
          </p>
        </div>
      </div>
    </UiProvider>
  )
}

export default App
