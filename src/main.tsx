import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import BusinessCard from './components/BusinessCard.tsx';
import './index.css';

// Rota única extra; não vale um roteador. A Vercel reescreve /cartao para o index.html (vercel.json).
const isCard = location.pathname.replace(/\/$/, '') === '/cartao';

createRoot(document.getElementById('root')!).render(
  <StrictMode>{isCard ? <BusinessCard /> : <App />}</StrictMode>
);
