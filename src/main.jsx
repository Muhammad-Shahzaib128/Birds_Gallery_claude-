import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { BirdProvider } from './context/BirdContext.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BirdProvider>
      <App />
    </BirdProvider>
  </StrictMode>
);
