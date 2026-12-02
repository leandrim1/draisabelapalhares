import { waLink } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="limite hero__grade">
        <div className="hero__texto" data-reveal="baixo">
          <p className="sobrancelha">Cirurgiã-dentista · Estética dental</p>
          <h1>
            Seu sorriso, com naturalidade
            <br className="so-desktop" /> e sofisticação.
          </h1>
          <p className="destaque">
            Clareamento e facetas em resina com técnica, delicadeza e atendimento humanizado — para
            resultados que valorizam a sua beleza e a sua confiança.
          </p>
          <div className="hero__acoes">
            <a
              className="botao botao--principal"
              href={waLink('Olá, Dra. Isabela! Quero agendar minha avaliação.')}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon size={20} />
              Agendar minha avaliação
            </a>
            <a className="botao botao--contorno" href="#servicos">
              Ver serviços
            </a>
          </div>
        </div>

        <div className="hero__retrato" data-reveal="direita">
          <div className="retrato-arco">
            <img
              src="/assets/img/retrato-820.webp"
              srcSet="/assets/img/retrato-480.webp 480w, /assets/img/retrato-640.webp 640w, /assets/img/retrato-820.webp 820w"
              sizes="(max-width: 899px) 78vw, 420px"
              alt="Retrato da Dra. Isabela Palhares, cirurgiã-dentista em Patos de Minas."
              width={820}
              height={1025}
              /* React 18 ainda não conhece a propriedade em camelCase */
              {...{ fetchpriority: 'high' }}
              decoding="async"
            />
          </div>
          <img
            className="retrato-arco__monograma"
            src="/assets/img/monograma.png"
            alt=""
            width={132}
            height={220}
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
