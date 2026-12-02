import { CONFIG, hasInstagram, waLink } from '../config';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InstagramIcon } from './InstagramIcon';

export function Contato() {
  return (
    <section className="secao secao--escura secao--contato" id="contato" aria-labelledby="contato-titulo">
      <div className="limite limite--estreito centro">
        <Reveal>
          <h2 className="manuscrita manuscrita--clara" id="contato-titulo">
            Meu contato
          </h2>
          <p className="destaque centro">
            Vamos conversar sobre o sorriso dos seus sonhos?
          </p>

          <div className="contato__acoes">
            <a
              className="botao botao--whatsapp botao--grande"
              href={waLink('Olá, Dra. Isabela! Vim pelo site e gostaria de conversar sobre o meu sorriso.')}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon size={24} />
              Chamar no WhatsApp
            </a>

            {hasInstagram && (
              <a
                className="botao botao--claro"
                href={CONFIG.INSTAGRAM_URL}
                target="_blank"
                rel="noopener"
              >
                <InstagramIcon size={20} />
                Instagram
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
