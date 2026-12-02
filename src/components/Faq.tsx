import { useState } from 'react';
import { FAQ } from '../content';
import { Reveal } from './Reveal';

export function Faq() {
  const [abertos, setAbertos] = useState<number[]>([0]);

  const alternar = (i: number) =>
    setAbertos((atuais) =>
      atuais.includes(i) ? atuais.filter((n) => n !== i) : [...atuais, i],
    );

  return (
    <section className="secao secao--areia" id="duvidas" aria-labelledby="duvidas-titulo">
      <div className="limite limite--estreito">
        <Reveal className="secao__cabecalho">
          <h2 className="manuscrita" id="duvidas-titulo">
            Dúvidas
          </h2>
          <p className="secao__apoio">Perguntas que recebo com frequência.</p>
        </Reveal>

        <div className="acordeao">
          {FAQ.map((item, i) => {
            const aberto = abertos.includes(i);
            return (
              <Reveal key={item.pergunta} className="acordeao__item" delay={i * 70}>
                <h3 className="acordeao__titulo">
                  <button
                    type="button"
                    id={`pergunta-${i}`}
                    className="acordeao__gatilho"
                    aria-expanded={aberto}
                    aria-controls={`resposta-${i}`}
                    onClick={() => alternar(i)}
                  >
                    <span>{item.pergunta}</span>
                    <span className="acordeao__sinal" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`resposta-${i}`}
                  role="region"
                  aria-labelledby={`pergunta-${i}`}
                  className="acordeao__painel"
                  hidden={!aberto}
                >
                  <p>{item.resposta}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
