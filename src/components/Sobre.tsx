import { Reveal } from './Reveal';

export function Sobre() {
  return (
    <section className="secao" id="sobre" aria-labelledby="sobre-titulo">
      <div className="limite sobre__grade">
        <Reveal className="sobre__foto" from="esquerda">
          <img
            src="/assets/img/retrato-sobre.webp"
            alt="Dra. Isabela Palhares, cirurgiã-dentista, em retrato de estúdio."
            width={560}
            height={700}
            loading="lazy"
            decoding="async"
          />
        </Reveal>

        <Reveal className="sobre__texto" from="direita">
          <h2 className="manuscrita" id="sobre-titulo">
            Sobre mim
          </h2>
          <p>
            Muito prazer, me chamo <strong>Isabela Palhares</strong>!
          </p>
          <p>
            Sou uma dentista apaixonada por transformar sorrisos com naturalidade, sofisticação e
            excelência em cada detalhe.
          </p>
          <p>
            Atuo com foco em estética dental, especialmente clareamento e facetas em resina, unindo
            técnica, delicadeza e um atendimento humanizado para proporcionar resultados que
            valorizam a beleza e a confiança de cada paciente.
          </p>
          <p className="sobre__assinatura">Será incrível poder entregar seu sorriso dos sonhos!</p>
        </Reveal>
      </div>
    </section>
  );
}
