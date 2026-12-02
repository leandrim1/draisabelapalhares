import { PASSOS } from '../content';
import { Reveal } from './Reveal';

export function ComoFunciona() {
  return (
    <section className="secao" aria-labelledby="passos-titulo">
      <div className="limite">
        <Reveal className="secao__cabecalho">
          <h2 className="manuscrita" id="passos-titulo">
            Como funciona
          </h2>
          <p className="secao__apoio">Do primeiro contato ao acompanhamento, em quatro passos.</p>
        </Reveal>

        <ol className="passos">
          {PASSOS.map((passo, i) => (
            <Reveal as="li" key={passo.n} className="passo" delay={i * 80}>
              <span className="passo__numero" aria-hidden="true">
                {passo.n}
              </span>
              <p>{passo.texto}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
