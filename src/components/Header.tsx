import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV } from '../content';
import { waLink } from '../config';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { WhatsAppIcon } from './WhatsAppIcon';

const IDS = NAV.map((item) => item.href.slice(1));

export function Header() {
  const [aberto, setAberto] = useState(false);
  const [comSombra, setComSombra] = useState(false);
  const painelRef = useRef<HTMLDivElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const secaoAtiva = useScrollSpy(IDS);

  const fechar = useCallback(() => setAberto(false), []);

  /* Sombra sutil assim que a página sai do topo. */
  useEffect(() => {
    const aoRolar = () => setComSombra(window.scrollY > 8);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  /* Esc fecha o menu e devolve o foco ao botão; clique fora também fecha. */
  useEffect(() => {
    if (!aberto) return;

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        fechar();
        botaoRef.current?.focus();
      }
    };
    const aoClicar = (e: MouseEvent) => {
      const alvo = e.target as Node;
      if (!painelRef.current?.contains(alvo) && !botaoRef.current?.contains(alvo)) fechar();
    };

    document.addEventListener('keydown', aoTeclar);
    document.addEventListener('mousedown', aoClicar);
    document.body.classList.add('sem-rolagem');

    return () => {
      document.removeEventListener('keydown', aoTeclar);
      document.removeEventListener('mousedown', aoClicar);
      document.body.classList.remove('sem-rolagem');
    };
  }, [aberto, fechar]);

  /* Fecha ao passar para a versão desktop, para o menu não ficar preso aberto. */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const aoMudar = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) setAberto(false);
    };
    aoMudar(mq);
    mq.addEventListener('change', aoMudar);
    return () => mq.removeEventListener('change', aoMudar);
  }, []);

  return (
    <header className={`cabecalho${comSombra ? ' cabecalho--fixo' : ''}`}>
      <div className="cabecalho__barra limite">
        {/* Sem aria-label: ele substituiria o texto visível e criaria uma
            divergência entre o rótulo lido e o que está na tela. */}
        <a className="cabecalho__marca" href="#topo">
          <img
            src="/assets/img/monograma.png"
            alt=""
            width={132}
            height={220}
            decoding="async"
          />
          <span className="cabecalho__nome">
            Isabela Palhares
            <small>Cirurgiã-dentista</small>
          </span>
          <span className="so-leitor-tela">, voltar ao início</span>
        </a>

        <nav className="cabecalho__nav" aria-label="Navegação principal">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={secaoAtiva === item.href.slice(1) ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="botao botao--principal cabecalho__cta"
          href={waLink('Olá, Dra. Isabela! Quero agendar uma avaliação.')}
          target="_blank"
          rel="noopener"
        >
          Agendar
        </a>

        <button
          ref={botaoRef}
          type="button"
          className="hamburguer"
          aria-expanded={aberto}
          aria-controls="menu-mobile"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto((v) => !v)}
        >
          <span className="hamburguer__traco" aria-hidden="true" />
          <span className="hamburguer__traco" aria-hidden="true" />
          <span className="hamburguer__traco" aria-hidden="true" />
        </button>
      </div>

      <div
        id="menu-mobile"
        ref={painelRef}
        className={`menu-mobile${aberto ? ' is-aberto' : ''}`}
        hidden={!aberto}
      >
        <nav aria-label="Navegação principal (celular)">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={fechar}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          className="botao botao--whatsapp menu-mobile__cta"
          href={waLink('Olá, Dra. Isabela! Quero agendar uma avaliação.')}
          target="_blank"
          rel="noopener"
          onClick={fechar}
        >
          <WhatsAppIcon size={20} />
          Agendar pelo WhatsApp
        </a>
      </div>
    </header>
  );
}
