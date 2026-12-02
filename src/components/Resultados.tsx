import { useState } from 'react';
import { RESULTADOS } from '../content';
import { Reveal } from './Reveal';
import { Lightbox } from './Lightbox';

export function Resultados() {
  const [aberta, setAberta] = useState<number | null>(null);

  return (
    <section className="secao" id="resultados" aria-labelledby="resultados-titulo">
      <div className="limite">
        <Reveal className="secao__cabecalho">
          <h2 className="manuscrita" id="resultados-titulo">
            Resultados
          </h2>
          <p className="secao__apoio">
            Alguns sorrisos acompanhados por mim. Clique em uma foto para ampliar.
          </p>
        </Reveal>

        {/* AUTORIZAÇÃO DE IMAGEM — pendente de confirmação.
            O Código de Ética Odontológica (art. 44) exige autorização de uso de
            imagem assinada por cada paciente antes da divulgação. Confirme que
            as três autorizações estão assinadas e arquivadas; sem isso, remova a
            foto correspondente de RESULTADOS em src/content.ts. */}
        <ul className="galeria">
          {RESULTADOS.map((foto, i) => (
            <Reveal as="li" key={foto.src} delay={i * 90}>
              <button
                type="button"
                className="galeria__item"
                onClick={() => setAberta(i)}
                aria-haspopup="dialog"
              >
                <img
                  src={foto.srcGrade}
                  srcSet={`${foto.srcGrade} 640w, ${foto.src} ${foto.width}w`}
                  sizes="(max-width: 599px) 92vw, (max-width: 899px) 46vw, 340px"
                  alt={foto.alt}
                  width={foto.width}
                  height={foto.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="galeria__lupa" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-3.5-3.5M11 8v6M8 11h6" />
                  </svg>
                </span>
                <span className="so-leitor-tela">Ampliar foto {i + 1}</span>
              </button>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <p className="galeria__aviso">
            Resultados podem variar de acordo com cada caso. Imagens autorizadas pelos pacientes.
          </p>
        </Reveal>
      </div>

      <Lightbox indice={aberta} onFechar={() => setAberta(null)} onNavegar={setAberta} />
    </section>
  );
}
