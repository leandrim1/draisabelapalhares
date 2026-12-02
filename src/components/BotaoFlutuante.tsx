import { useEffect, useState } from 'react';
import { waLink } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Botão de WhatsApp fixo, que aparece depois da primeira dobra. */
export function BotaoFlutuante() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 420);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  return (
    <a
      className={`flutuante${visivel ? ' is-visivel' : ''}`}
      href={waLink('Olá, Dra. Isabela! Vim pelo site e gostaria de agendar uma avaliação.')}
      target="_blank"
      rel="noopener"
      aria-label="Falar com a Dra. Isabela no WhatsApp"
    >
      <WhatsAppIcon size={26} />
      <span className="flutuante__texto">WhatsApp</span>
    </a>
  );
}
