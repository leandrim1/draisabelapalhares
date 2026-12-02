import { useCallback, useEffect, useRef } from 'react';
import { RESULTADOS } from '../content';

type Props = {
  /** Índice da foto aberta, ou null quando o lightbox está fechado. */
  indice: number | null;
  onFechar: () => void;
  onNavegar: (novoIndice: number) => void;
};

/** Visualizador simples sobre <dialog>: o próprio navegador cuida do foco
 *  preso na janela, da tecla Esc e da devolução do foco ao fechar. */
export function Lightbox({ indice, onFechar, onNavegar }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const aberto = indice !== null;

  const anterior = useCallback(() => {
    if (indice === null) return;
    onNavegar((indice - 1 + RESULTADOS.length) % RESULTADOS.length);
  }, [indice, onNavegar]);

  const proxima = useCallback(() => {
    if (indice === null) return;
    onNavegar((indice + 1) % RESULTADOS.length);
  }, [indice, onNavegar]);

  useEffect(() => {
    const dialogo = dialogRef.current;
    if (!dialogo) return;

    if (aberto && !dialogo.open) {
      dialogo.showModal();
      document.body.classList.add('sem-rolagem');
    } else if (!aberto && dialogo.open) {
      dialogo.close();
    }
  }, [aberto]);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        anterior();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        proxima();
      }
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [aberto, anterior, proxima]);

  const atual =
    indice === null ? null : { foto: RESULTADOS[indice], posicao: indice + 1 };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Foto de resultado ampliada"
      onClose={() => {
        document.body.classList.remove('sem-rolagem');
        onFechar();
      }}
      onClick={(e) => {
        /* Clique no fundo (fora da figura) fecha. */
        if (e.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      {atual && (
        <div className="lightbox__conteudo">
          <button
            type="button"
            className="lightbox__fechar"
            onClick={() => dialogRef.current?.close()}
            aria-label="Fechar"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <figure className="lightbox__figura">
            <img
              src={atual.foto.src}
              alt={atual.foto.alt}
              width={atual.foto.width}
              height={atual.foto.height}
            />
            <figcaption>
              <span aria-live="polite">
                Foto {atual.posicao} de {RESULTADOS.length}
              </span>
            </figcaption>
          </figure>

          {RESULTADOS.length > 1 && (
            <div className="lightbox__navegacao">
              <button type="button" onClick={anterior} aria-label="Foto anterior">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button type="button" onClick={proxima} aria-label="Próxima foto">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
