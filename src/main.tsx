import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import AdoptionCertificate from './components/AdoptionCertificate';
import { readAdoption } from './adoption';
import { LanguageProvider } from './LanguageContext';
import './styles/global.css';

// A link with #adopt=... opens a customer's adoption certificate instead of the gallery.
const adoption = readAdoption();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LanguageProvider>
      {adoption ? <AdoptionCertificate adoption={adoption} /> : <App />}
    </LanguageProvider>
  </React.StrictMode>
);
