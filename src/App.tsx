import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Sobre } from './components/Sobre';
import { Servicos } from './components/Servicos';
import { Resultados } from './components/Resultados';
import { ComoFunciona } from './components/ComoFunciona';
import { Faq } from './components/Faq';
import { Localizacao } from './components/Localizacao';
import { Contato } from './components/Contato';
import { Footer } from './components/Footer';
import { BotaoFlutuante } from './components/BotaoFlutuante';
import { SeoSchema } from './components/SeoSchema';
import { useReveal } from './hooks/useReveal';

export default function App() {
  useReveal();

  return (
    <>
      <a className="pular-para-conteudo" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">
        <Hero />
        <Sobre />
        <Servicos />
        <Resultados />
        <ComoFunciona />
        <Faq />
        <Localizacao />
        <Contato />
      </main>

      <Footer />
      <BotaoFlutuante />
      <SeoSchema />
    </>
  );
}
