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
          Cirurgiã-dentista · {CONFIG.CRO}
        </p>
        <p className="rodape__endereco">
          {CLINICA.nome} · {CLINICA.rua}, {CLINICA.bairro} · {CLINICA.cidade} — {CLINICA.uf}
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

        <p className="rodape__copy">© {ano} Dra. Isabela Palhares. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
