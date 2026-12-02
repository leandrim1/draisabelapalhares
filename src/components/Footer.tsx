import { CONFIG, hasInstagram } from '../config';
import { InstagramIcon } from './InstagramIcon';
import { CLINICA } from '../content';

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="rodape">
      <div className="limite centro">
        <img
          className="rodape__monograma"
          src="/assets/img/monograma.png"
          alt=""
          width={132}
          height={220}
          loading="lazy"
          decoding="async"
        />
        <p className="rodape__nome">Dra. Isabela Palhares</p>
        <p className="rodape__registro">
          Cirurgiã-dentista, {CONFIG.CRO}
        </p>
        <p className="rodape__endereco">
          {CLINICA.nome}
          <br />
          {CLINICA.rua}, {CLINICA.bairro}, {CLINICA.cidade} - {CLINICA.uf}
        </p>

        {hasInstagram && (
          <a
            className="rodape__social"
            href={CONFIG.INSTAGRAM_URL}
            target="_blank"
            rel="noopener"
            aria-label="Instagram da Dra. Isabela Palhares"
          >
            <InstagramIcon size={22} />
          </a>
        )}

        {/* O HTML é gerado no build, então o ano fica congelado na data da
            publicação. Com suppressHydrationWarning o React atualiza o ano no
            navegador, sem avisar sobre a diferença: na virada do ano o rodapé
            se corrige sozinho, mesmo sem um novo deploy. */}
        <p className="rodape__copy" suppressHydrationWarning>
          © {ano} Dra. Isabela Palhares. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
