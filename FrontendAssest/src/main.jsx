import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { TakApp } from './TakApp';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TakApp />
  </StrictMode>,
)
