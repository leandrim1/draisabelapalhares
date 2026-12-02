import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

const raiz = document.getElementById('raiz')!;

/* A página chega pré-renderizada em HTML (bom para SEO e para o primeiro
   desenho); aqui ela só ganha interatividade. */
if (raiz.hasChildNodes()) {
  hydrateRoot(raiz, <StrictMode><App /></StrictMode>);
} else {
  createRoot(raiz).render(<StrictMode><App /></StrictMode>);
}
