import { StrictMode, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const rootEl = document.getElementById('root');

function RootReveal({ children }) {
  useLayoutEffect(() => {
    rootEl?.classList.add('vsh-hydrated');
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
