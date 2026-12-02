import { useEffect, useState } from 'react';

/** Marca o link do menu correspondente à seção visível (aria-current="true"). */
export function useScrollSpy(ids: readonly string[]): string {
  const [ativo, setAtivo] = useState('');

  useEffect(() => {
    const secoes = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (secoes.length === 0 || !('IntersectionObserver' in window)) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        const visiveis = entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visiveis[0]) setAtivo(visiveis[0].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    secoes.forEach((s) => observador.observe(s));
    return () => observador.disconnect();
  }, [ids]);

  return ativo;
}
