import { useEffect } from 'react';

/** Revela os elementos com [data-reveal] conforme entram na tela.
 *  Sem JavaScript (ou com "movimento reduzido") o conteúdo já nasce visível:
 *  o CSS só esconde quando a classe `js` existe em <html>. */
export function useReveal(): void {
  useEffect(() => {
    const alvos = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (alvos.length === 0) return;

    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (semMovimento || !('IntersectionObserver' in window)) {
      alvos.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          /* Revela quando o bloco entra na tela — e também quando a página
             já passou por ele (salto por âncora ou rolagem muito rápida),
             para que nenhum trecho fique invisível. */
          const jaPassou = entrada.boundingClientRect.bottom < 0;
          if (!entrada.isIntersecting && !jaPassou) return;
          entrada.target.classList.add('is-visible');
          observador.unobserve(entrada.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    );

    alvos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);
}
