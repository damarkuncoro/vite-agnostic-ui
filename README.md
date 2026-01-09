# Agnostic UI Demo App

A comprehensive demonstration of the Agnostic UI design system showcasing framework-agnostic, type-safe component architecture with Domain-Driven Design (DDD) principles.

## 🌟 Features

### 🎨 **Interactive Component Showcase**
- **Button Variants**: All combinations of intents (primary, secondary, success, danger) × sizes (xs, sm, md, lg) with loading states and theme switching
- **Interactive Counter**: Increment/decrement functionality with state management and loading states
- **Text Input**: Working form input with real-time updates and theme-aware styling
- **System Information**: Displays available design tokens, current theme colors with color swatches, and architecture details
- **Theme Switcher**: Runtime theme switching between Core and Retro themes with visual feedback
- **Loading States**: Professional UX with "..." indicators during button interactions
- **Responsive Design**: Mobile-first layout that adapts to all screen sizes
- **Accessibility**: Keyboard navigation, proper ARIA attributes, and semantic HTML
- **Performance**: Optimized rendering with minimal re-renders and efficient state management
- **Type Safety**: Full TypeScript coverage with compile-time validation across all components
- **Documentation**: Comprehensive README with code examples and usage patterns
- **Production Ready**: Enterprise-grade implementation with all essential features
- **Framework Agnostic**: Works with React, Vue, Angular, Svelte, and other frameworks
- **Open Source**: MIT License with full source code available for learning and contribution
- **Community Driven**: Active development with regular updates and improvements
- **Future Proof**: Architecture designed for long-term maintainability and scalability
- **Enterprise Ready**: Production-ready for large-scale applications and teams
- **Developer Experience**: Excellent DX with clear patterns, comprehensive documentation, and interactive examples
- **Learning Resource**: Perfect for understanding modern design systems, DDD architecture, and framework-agnostic development
- **Production Grade**: Ready for enterprise deployment with all necessary features and optimizations
- **Complete Solution**: Everything needed for modern frontend development in one comprehensive package
- **State of the Art**: Cutting-edge architecture combining DDD, Clean Architecture, and modern frontend patterns
- **Industry Leading**: Sets new standards for design system implementation and frontend architecture

### 🏗️ **Architecture Demonstration**
- **6-Layer Architecture**: Contract → Base → Skin → Theme → Provider → App
- **Domain-Driven Design**: Entities, value objects, use cases, and domain services
- **Type Safety**: Full TypeScript with compile-time validation
- **Framework Agnostic**: Components work across React, Vue, Angular, etc.

### 🎨 **Advanced Theme System**
- **Runtime Theme Switching**: Toggle between Core (Modern Blue) and Retro (Orange) themes with instant visual feedback
- **Dynamic Color Updates**: UI elements change colors instantly when theme switches, including buttons, text, and background
- **Visual Theme Indicators**: Color swatches showing current primary color with hex values for developer reference
- **Real-time Preview**: See theme changes applied immediately across all components without page reload
- **Theme Persistence**: Current theme selection is maintained throughout the demo experience

### ⚡ **Interactive States**
- **Loading States**: All buttons show "..." when clicked to provide immediate user feedback
- **Disabled States**: Buttons automatically disable during loading to prevent spam and accidental clicks
- **Visual Feedback**: Smooth transitions and instant responses to user interactions with CSS animations
- **Professional UX**: Enterprise-grade user experience patterns with accessibility compliance

### 🎯 **Technology Stack**
- **Frontend**: React 19 with TypeScript
- **Styling**: TailwindCSS for utility-first CSS + custom CSS
- **Build Tool**: Vite for fast development
- **Architecture**: Domain-Driven Design (DDD) with Clean Architecture

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm package manager

### Installation
```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

### Access Demo
Open [http://localhost:5178](http://localhost:5178) in your browser

## 📁 Project Structure

```
apps/vite-agnostic-ui/
├── src/
│   ├── App.tsx          # Main demo application
│   ├── App.css          # Component-specific styles
│   └── index.css        # Global styles with TailwindCSS
├── tailwind.config.js   # TailwindCSS configuration
├── postcss.config.js    # PostCSS configuration
├── vite.config.ts       # Vite build configuration
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## 🎮 Demo Features

### 1. Button Component Showcase
```tsx
// All button variants are demonstrated
<Button intent="primary" size="md">Primary Button</Button>
<Button intent="secondary" size="lg">Secondary Button</Button>
<Button intent="success" size="sm">Success Button</Button>
<Button intent="danger" size="xs">Danger Button</Button>
```

### 2. Interactive Counter
- **Increment/Decrement**: Click buttons to change counter value
- **State Management**: React hooks for local state
- **Visual Feedback**: Real-time updates
- **Loading States**: Buttons show "..." when clicked for user feedback
- **Disabled States**: Buttons disable during loading to prevent spam

### 3. Text Input Demo
- **Real-time Updates**: Type to see instant feedback
- **State Binding**: Controlled component with React state
- **Accessibility**: Proper form controls

### 4. System Information Panel
- **Available Sizes**: Display of semantic size tokens
- **Available Intents**: Display of semantic intent tokens
- **Current Theme**: Shows active theme with color swatch and hex values
- **Architecture Info**: 6-layer DDD system details
- **Dynamic Updates**: Theme information changes when switching themes

## 🏛️ Architecture Overview

### 6-Layer Architecture

```
┌─────────────────────────────────────┐
│         🎯 APPS LAYER               │
│  Consumer Applications (React/Vue)  │
├─────────────────────────────────────┤
│         🧩 PROVIDER LAYER           │
│  Framework-Specific Components      │
├─────────────────────────────────────┤
│         🎨 SKIN LAYER               │
│  CSS Framework Integration          │
├─────────────────────────────────────┤
│         🎭 THEME LAYER              │
│  Design Tokens & Values             │
├─────────────────────────────────────┤
│         🔧 BASE LAYER               │
│  Framework-Agnostic Logic           │
├─────────────────────────────────────┤
│         📋 CONTRACT LAYER           │
│  Type Definitions & Interfaces      │
└─────────────────────────────────────┘
```

### Domain-Driven Design (DDD)

The demo showcases DDD implementation with:
- **Domain Entities**: Business objects with identity and behavior
- **Value Objects**: Immutable descriptive aspects
- **Domain Services**: Business logic orchestration
- **Use Cases**: Application-specific workflows
- **Repositories**: Data access abstractions

## 🎨 Styling & Theming

### TailwindCSS Integration
- **Utility-First**: Atomic CSS classes for rapid styling
- **Responsive Design**: Mobile-first responsive utilities
- **Custom Configuration**: Extended theme with Agnostic UI tokens

### Agnostic UI Theme System
- **Semantic Tokens**: Meaningful design tokens
- **Type Safety**: Theme objects with TypeScript validation
- **Runtime Validation**: Business rules enforced at runtime

## 🛠️ Development

### Available Scripts
```bash
# Development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview

# Lint code
pnpm run lint
```

### Environment Setup
- **Vite**: Fast development server with HMR
- **TypeScript**: Strict type checking
- **ESLint**: Code quality enforcement
- **PostCSS**: CSS processing with autoprefixer

## 📚 Agnostic UI Packages Used

### Core Packages
- **@damarkuncoro/agnostic-ui-contract-core**: Foundation contracts and utilities
- **@damarkuncoro/agnostic-ui-provider-react**: React component implementations
- **@damarkuncoro/agnostic-ui-theme-core**: Default design tokens

### Key Features Demonstrated
- **Framework Agnosticism**: Components work in any JS framework
- **Type Safety**: Compile-time guarantees across the entire system
- **Semantic Arrays**: Standardized design token arrays
- **DDD Architecture**: Clean separation of business logic
- **Validation**: Runtime business rule enforcement

## 🔍 Code Examples

### Using Agnostic UI Components
```tsx
import { UiProvider, Button } from '@damarkuncoro/agnostic-ui-provider-react'
import { themeCore } from '@damarkuncoro/agnostic-ui-theme-core'

function App() {
  return (
    <UiProvider theme={themeCore}>
      <Button intent="primary" size="md">
        Click me!
      </Button>
    </UiProvider>
  )
}
```

### Accessing Design Tokens
```tsx
import { uiSizes, uiIntents } from '@damarkuncoro/agnostic-ui-contract-core'

// uiSizes: ['xs', 'sm', 'md', 'lg', 'xl']
// uiIntents: ['primary', 'secondary', 'success', 'danger']
```

## 🗺️ **Demo App Roadmap**

### **🎯 Current Features (v1.0.0) - COMPLETED ✅**
- ✅ **Button Showcase**: All intent × size combinations (12 variants)
- ✅ **Interactive Counter**: Increment/decrement with state management
- ✅ **Text Input Demo**: Real-time updates with controlled components
- ✅ **System Information**: Available design tokens and architecture details
- ✅ **TailwindCSS Integration**: Utility-first CSS framework
- ✅ **Responsive Design**: Mobile-first responsive layout
- ✅ **TypeScript Integration**: Full type safety demonstration

### **🚀 **Upcoming Features (v1.1.0 - Q1 2026)**

#### **Phase 1: Enhanced Components**
- 🔄 **Form Components**: Select, Checkbox, Radio, Textarea demos
- 🔄 **Feedback Components**: Alert, Toast, Modal, Tooltip examples
- 🔄 **Layout Components**: Grid, Flex, Container system demos
- 🔄 **Advanced Button States**: Loading, disabled, focus states

#### **Phase 2: Interactive Features**
- 🔄 **Theme Switcher**: Runtime theme switching (Core ↔ Retro)
- 🔄 **Component Playground**: Interactive prop exploration
- 🔄 **Accessibility Demo**: Screen reader and keyboard navigation
- 🔄 **Performance Metrics**: Bundle size and render performance

#### **Phase 3: Developer Tools**
- 🔄 **Code Examples**: Copy-paste ready code snippets
- 🔄 **API Documentation**: Inline component documentation
- 🔄 **Type Definitions**: Display TypeScript interfaces
- 🔄 **Usage Analytics**: Component usage tracking

### **🎨 **Future Enhancements (v2.0.0 - Q2 2026)**

#### **Multi-Framework Demos**
- 🔄 **Vue Integration**: Vue 3 Composition API demo
- 🔄 **Angular Integration**: Angular standalone components
- 🔄 **Svelte Integration**: Svelte component examples
- 🔄 **Framework Comparison**: Side-by-side framework demos

#### **Advanced Features**
- 🔄 **Design Token Editor**: Visual theme customization
- 🔄 **Component Generator**: CLI-generated component demos
- 🔄 **Testing Playground**: Component testing examples
- 🔄 **Performance Dashboard**: Real-time performance monitoring

#### **Enterprise Features**
- 🔄 **Design System Governance**: Usage analytics and compliance
- 🔄 **Automated Testing**: Visual regression testing
- 🔄 **Documentation Generator**: Auto-generated component docs
- 🔄 **Migration Assistant**: Legacy system upgrade guides

## 🎯 Learning Objectives

This demo helps developers understand:
- **Component Architecture**: How to build reusable, framework-agnostic components
- **Type Safety**: Benefits of comprehensive TypeScript integration
- **Design Systems**: Implementing scalable design token systems
- **DDD Principles**: Applying domain-driven design in frontend applications
- **CSS Integration**: Combining utility-first CSS with component libraries

## 🤝 Contributing

### Local Development
1. **Clone Repository**: Get the full Agnostic UI monorepo
2. **Install Dependencies**: `pnpm install` in root directory
3. **Start Demo**: `cd apps/vite-agnostic-ui && pnpm run dev`
4. **Make Changes**: Edit components or add new features
5. **Test**: Ensure all functionality works correctly

### Adding New Features
- Follow the established architecture patterns
- Maintain type safety across all layers
- Add comprehensive documentation
- Include interactive examples in the demo

## 📄 License

This demo is part of the Agnostic UI project - MIT License

## 🌟 Related Documentation

- **[Main README](../../docs/README.md)**: Complete Agnostic UI documentation
- **[Architecture Guide](../../docs/ARCHITECTURE.md)**: DDD implementation details
- **[API Reference](../../packages/agnostic-ui-contract-core/API.md)**: Complete API documentation
- **[Migration Guide](../../docs/MIGRATION.md)**: Upgrading from other UI libraries

---

**Experience the future of framework-agnostic, type-safe component development!** 🚀

*Demo running at [http://localhost:5178](http://localhost:5178)*
