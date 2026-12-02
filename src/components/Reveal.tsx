import type { ElementType, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Atraso em escadinha, em milissegundos. */
  delay?: number;
  /** Direção discreta da entrada. */
  from?: 'baixo' | 'esquerda' | 'direita';
  as?: ElementType;
  className?: string;
};

/** Envolve um bloco para que ele entre suavemente ao rolar a página. */
export function Reveal({ children, delay = 0, from = 'baixo', as, className }: Props) {
  const Tag = (as ?? 'div') as ElementType;
  return (
    <Tag
      className={className}
      data-reveal={from}
      style={delay ? ({ ['--reveal-delay' as string]: `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
