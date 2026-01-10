import { useState } from 'react'
import { UiProvider, Button, Icon } from '@damarkuncoro/agnostic-ui-provider-react'
import { themeCore } from '@damarkuncoro/agnostic-ui-theme-core'
import './App.css'
import ButtonProcessDemo from './ButtonProcessDemo'

function App() {
  const [count, setCount] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const [currentThemeName, setCurrentThemeName] = useState<'core' | 'retro'>('core')
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState<'main' | 'button-process'>('main')

  // Local arrays for demo (normally imported from contract-core)
  const uiSizes = ['xs', 'sm', 'md', 'lg', 'xl']
  const uiIntents = ['primary', 'secondary', 'success', 'danger']

  // Button click handler with loading effect
  const handleButtonClick = async (action: () => void) => {
    if (isLoading) return
    setIsLoading(true)
    action()
    setTimeout(() => setIsLoading(false), 200) // Brief loading state
  }

  // Theme switching logic
  const themes = {
    core: {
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
    },
    retro: {
      ...themeCore,
      tokens: {
        ...themeCore.tokens,
        color: {
          ...themeCore.tokens.color,
          palette: {
            ...themeCore.tokens.color.palette,
            primary: {
              50: '#fef2f2',
              100: '#fee2e2',
              200: '#fecaca',
              300: '#fca5a5',
              400: '#f87171',
              500: '#d35400', // Retro orange
              600: '#b74100',
              700: '#9a3400',
              800: '#7f2a00',
              900: '#662100'
            }
          }
        },
        radius: {
          none: '0',
          sm: '0.125rem',
          md: '0.375rem',
          lg: '0.5rem',
          full: '9999px'
        }
      }
    }
  }

  const currentTheme = themes[currentThemeName]

  // Render different pages based on currentPage
  if (currentPage === 'button-process') {
    return <ButtonProcessDemo />
  }

  return (
    <UiProvider theme={currentTheme}>
      <div className="app-container">
        <div className="header">
          <h1>🚀 Agnostic UI Demo</h1>
          <p>Framework-agnostic, type-safe component system</p>

          {/* Page Navigation */}
          <div className="page-navigation">
            <button
              className={`nav-btn ${currentPage === 'main' ? 'active' : ''}`}
              onClick={() => setCurrentPage('main')}
            >
              Main Demo
            </button>
            <button
              className={`nav-btn ${currentPage === 'button-process' ? 'active' : ''}`}
              onClick={() => setCurrentPage('button-process')}
            >
              🔬 Button Process Demo
            </button>
          </div>

          {/* Theme Switcher */}
          <div className="theme-switcher">
            <div className="theme-buttons">
              <button
                className={`theme-btn ${currentThemeName === 'core' ? 'active' : ''}`}
                onClick={() => setCurrentThemeName('core')}
              >
                Core Theme
              </button>
              <button
                className={`theme-btn ${currentThemeName === 'retro' ? 'active' : ''}`}
                onClick={() => setCurrentThemeName('retro')}
              >
                Retro Theme
              </button>
            </div>
            <div className="theme-info">
              <p>Current: <strong>{currentThemeName === 'core' ? 'Modern Blue' : 'Retro Orange'}</strong></p>
              <p>Framework-agnostic design tokens with runtime theme switching</p>
            </div>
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
                    onClick={() => handleButtonClick(() => setCount(count + 1))}
                    disabled={isLoading}
                  >
                    {isLoading ? '...' : `${intent} ${size}`}
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="demo-section">
          <h2>🎯 Icon Components</h2>
          <div className="icon-demo">
            <div className="icon-grid">
              {['chevron-down', 'chevron-up', 'close', 'check', 'plus', 'search', 'user', 'settings'].map(iconName => (
                <div key={iconName} className="icon-item">
                  <Icon name={iconName} size="lg" />
                  <span>{iconName}</span>
                </div>
              ))}
            </div>
            <div className="icon-sizes">
              <h3>Icon Sizes:</h3>
              {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => (
                <Icon key={size} name="check" size={size} />
              ))}
            </div>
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
              onClick={() => handleButtonClick(() => setCount(count - 1))}
              disabled={isLoading}
            >
              {isLoading ? '...' : '- Decrease'}
            </Button>

            <div className="counter-display">
              <h2>{count}</h2>
              <p>Count Value</p>
            </div>

            <Button
              intent="primary"
              size="lg"
              onClick={() => handleButtonClick(() => setCount(count + 1))}
              disabled={isLoading}
            >
              {isLoading ? '...' : '+ Increase'}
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
              <p>{currentThemeName === 'core' ? 'Modern Blue (Core)' : 'Retro Orange (Retro)'}</p>
              <div className="theme-colors">
                <div
                  className="color-swatch"
                  style={{ backgroundColor: currentTheme.tokens.color.palette.primary[500] }}
                ></div>
                <span>Primary: {currentTheme.tokens.color.palette.primary[500]}</span>
              </div>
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
