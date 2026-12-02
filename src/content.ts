/* Todo o texto do site em um só lugar, para facilitar revisões.
   Conteúdo baseado no site atual da Dra. Isabela e na proposta aprovada.
   Regra editorial (Código de Ética Odontológica / CFO): sem promessa de
   resultado, sem preço ou promoção, sem linguagem sensacionalista e sem
   depoimentos. */

export const NAV = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#contato', label: 'Contato' },
] as const;

export const SERVICOS = [
  {
    n: '01',
    titulo: 'Consulta Preventiva',
    texto:
      'Avaliação completa para cuidar da saúde bucal e planejar o seu sorriso com segurança.',
    cta: 'Agendar',
    mensagem: 'Olá, Dra. Isabela! Quero agendar uma consulta preventiva.',
  },
  {
    n: '02',
    titulo: 'Protocolo Clareamento Expert',
    texto:
      'Clareamento planejado para um sorriso mais luminoso e natural, com acompanhamento profissional.',
    cta: 'Quero saber mais',
    mensagem: 'Olá, Dra. Isabela! Quero saber sobre o Protocolo Clareamento Expert.',
  },
  {
    n: '03',
    titulo: 'Recontorno Estético em Resina Composta',
    texto:
      'Pequenos ajustes de forma e harmonia que refinam o sorriso, preservando a naturalidade.',
    cta: 'Quero saber mais',
    mensagem: 'Olá, Dra. Isabela! Quero saber sobre o recontorno estético em resina composta.',
  },
] as const;

/* IMPORTANTE: AUTORIZAÇÃO DE IMAGEM
   As três fotos abaixo são de pacientes reais. Antes de publicar o site,
   confirme que existe autorização de uso de imagem assinada por cada paciente
   (exigência do Código de Ética Odontológica, art. 44). Sem a autorização
   assinada e arquivada, a foto correspondente deve ser removida desta lista. */
export const RESULTADOS = [
  {
    src: '/assets/img/resultado-1.webp',
    srcGrade: '/assets/img/resultado-1-640.webp',
    width: 848,
    height: 533,
    alt: 'Close lateral de sorriso após tratamento estético, com dentes alinhados e brilho natural.',
  },
  {
    src: '/assets/img/resultado-2.webp',
    srcGrade: '/assets/img/resultado-2-640.webp',
    width: 848,
    height: 533,
    alt: 'Sorriso de perfil mostrando a harmonia entre os dentes superiores e o contorno dos lábios.',
  },
  {
    src: '/assets/img/resultado-3.webp',
    srcGrade: '/assets/img/resultado-3-640.webp',
    width: 1120,
    height: 658,
    alt: 'Vista ampliada de um sorriso com dentes claros e formato natural após tratamento estético.',
  },
] as const;

export const PASSOS = [
  { n: 1, texto: 'Você chama no WhatsApp e agenda a avaliação' },
  { n: 2, texto: 'Consulta com escuta atenta e diagnóstico' },
  { n: 3, texto: 'Planejamento personalizado do seu sorriso' },
  { n: 4, texto: 'Tratamento com cuidado e acompanhamento' },
] as const;

export const FAQ = [
  {
    pergunta: 'O clareamento é indicado para todos?',
    resposta:
      'Depende de uma avaliação individual. Na consulta, definimos se o clareamento é o melhor caminho para o seu caso.',
  },
  {
    pergunta: 'O que são facetas em resina?',
    resposta:
      'São camadas de resina composta aplicadas sobre os dentes para melhorar forma, cor e harmonia do sorriso.',
  },
  {
    pergunta: 'Como agendo minha consulta?',
    resposta: 'Pelo botão de WhatsApp deste site: é rápido e sem compromisso.',
  },
] as const;

export const CLINICA = {
  nome: 'Inove Odontologia Especializada',
  rua: 'Rua Agenor Maciel, 159',
  bairro: 'Centro',
  cidade: 'Patos de Minas',
  uf: 'MG',
  pais: 'BR',
  horario: 'Seg a sex, das 8h às 12h e das 13h30 às 18h',
} as const;

export const ENDERECO_BUSCA = `${CLINICA.nome}, ${CLINICA.rua}, ${CLINICA.bairro}, ${CLINICA.cidade} - ${CLINICA.uf}`;
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ENDERECO_BUSCA)}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ENDERECO_BUSCA)}&output=embed`;
