import { CLINICA, MAPS_EMBED, MAPS_LINK } from '../content';
import { Reveal } from './Reveal';

export function Localizacao() {
  return (
    <section className="secao secao--escura" id="localizacao" aria-labelledby="localizacao-titulo">
      <div className="limite localizacao__grade">
        <Reveal from="esquerda">
          <p className="sobrancelha sobrancelha--clara">Localização</p>
          <h2 id="localizacao-titulo">Venha me conhecer</h2>
          <p className="destaque">
            Atendo na {CLINICA.nome}, em {CLINICA.cidade} — {CLINICA.uf}.
          </p>

          <dl className="ficha">
            <div>
              <dt>Clínica</dt>
              <dd>{CLINICA.nome}</dd>
            </div>
            <div>
              <dt>Endereço</dt>
              <dd>
                {CLINICA.rua} — {CLINICA.bairro}
                <br />
                {CLINICA.cidade} — {CLINICA.uf}
              </dd>
            </div>
            <div>
              <dt>Horário da clínica</dt>
              <dd>{CLINICA.horario}</dd>
            </div>
          </dl>

          <a className="botao botao--claro" href={MAPS_LINK} target="_blank" rel="noopener">
            Abrir no mapa
          </a>
        </Reveal>

        <Reveal className="mapa" from="direita">
          <iframe
            src={MAPS_EMBED}
            title={`Mapa com a localização da ${CLINICA.nome}, ${CLINICA.rua}, ${CLINICA.cidade} — ${CLINICA.uf}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}
