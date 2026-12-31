import { StrictMode, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/editorial.css'
import App from './App.jsx'

const CHUNK_RELOAD_KEY = 'vs_chunk_reload';

// Automatically recover once when a deploy/rebuild replaces hashed lazy chunks.
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  try {
    if (!sessionStorage.getItem(CHUNK_RELOAD_KEY)) {
      sessionStorage.setItem(CHUNK_RELOAD_KEY, '1');
      window.location.reload();
    }
  } catch {
    window.location.reload();
  }
});

const rootEl = document.getElementById('root');

function RootReveal({ children }) {
  useLayoutEffect(() => {
    rootEl?.classList.add('vsh-hydrated');
    try {
      sessionStorage.removeItem(CHUNK_RELOAD_KEY);
    } catch {
      /* ignore storage errors */
    }
  }, []);
  return children;
}

createRoot(rootEl).render(
  <StrictMode>
    <RootReveal>
      <App />
    </RootReveal>
  </StrictMode>,
);
