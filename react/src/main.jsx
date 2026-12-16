import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles shared by every framework version live in the repo root.
import '../../css/styles.css';
import App from './App.jsx';

document.documentElement.classList.add('js');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
