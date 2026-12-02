import { renderToString } from 'react-dom/server';
import App from './App';
import { CONFIG } from './config';
import { construirSchema } from './seo';

/** Usados apenas no build, para gerar o HTML estático da página. */
export function render(): string {
  return renderToString(<App />);
}

export { CONFIG, construirSchema };
