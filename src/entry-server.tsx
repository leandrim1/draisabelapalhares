import { renderToString } from 'react-dom/server';
import App from './App';
import { CONFIG } from './config';

/** Usados apenas no build, para gerar o HTML estático da página. */
export function render(): string {
  return renderToString(<App />);
}

export { CONFIG };
