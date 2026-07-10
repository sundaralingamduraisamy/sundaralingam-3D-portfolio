import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

const container = document.getElementById('root')!;

// Suppress known Vite HMR and Three.js r185 deprecation warnings in development console
const originalWarn = console.error; // React createRoot uses console.error
console.error = (...args) => {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('createRoot')) return;
  originalWarn(...args);
};

const originalWarn2 = console.warn;
console.warn = (...args) => {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('THREE.Clock')) return;
  originalWarn2(...args);
};

if (!(window as any).__REACT_ROOT__) {
  (window as any).__REACT_ROOT__ = createRoot(container);
}

(window as any).__REACT_ROOT__.render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
