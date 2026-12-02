import { SERVICOS } from '../content';
import { waLink } from '../config';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Servicos() {
  return (
    <section className="secao secao--areia" id="servicos" aria-labelledby="servicos-titulo">
      <div className="limite">
        <Reveal className="secao__cabecalho">
          <h2 className="manuscrita" id="servicos-titulo">
            Meus serviços
          </h2>
          <p className="secao__apoio">
            Cada atendimento começa por uma conversa e por um plano feito para o seu caso.
          </p>
        </Reveal>

        <ul className="cartoes">
          {SERVICOS.map((servico, i) => (
            <Reveal as="li" key={servico.n} className="cartao" delay={i * 90}>
              <span className="cartao__numero" aria-hidden="true">
                {servico.n}
              </span>
              <h3>{servico.titulo}</h3>
              <p>{servico.texto}</p>
              <a
                className="botao botao--contorno cartao__cta"
                href={waLink(servico.mensagem)}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon size={18} />
                <span>
                  {servico.cta}
                  <span className="so-leitor-tela"> — {servico.titulo}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
