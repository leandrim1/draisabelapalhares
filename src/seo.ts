import { CONFIG, hasInstagram } from './config';
import { CLINICA } from './content';

/** Dados estruturados (schema.org) para a busca do Google.
 *  Montados durante o build, em scripts/prerender.mjs, porque dependem do
 *  endereço final do site — que pode vir do CONFIG ou da própria Vercel.
 *  Ficam no <head> do HTML e não entram no JavaScript enviado ao visitante. */
export function construirSchema(siteUrl: string) {
  const base = siteUrl.replace(/\/$/, '');
  const telefone = CONFIG.WHATSAPP_NUMBER.includes('X')
    ? undefined
    : `+${CONFIG.WHATSAPP_NUMBER}`;

  const endereco = {
    '@type': 'PostalAddress',
    streetAddress: CLINICA.rua,
    addressLocality: CLINICA.cidade,
    addressRegion: CLINICA.uf,
    addressCountry: CLINICA.pais,
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    ...(base ? { '@id': `${base}/#clinica`, url: base } : {}),
    name: 'Dra. Isabela Palhares',
    description:
      'Cirurgiã-dentista com foco em estética dental: clareamento e facetas em resina composta, em Patos de Minas, MG.',
    ...(base
      ? { image: `${base}/assets/img/og-capa.jpg`, logo: `${base}/assets/img/monograma.png` }
      : {}),
    ...(telefone ? { telephone: telefone } : {}),
    ...(hasInstagram ? { sameAs: [CONFIG.INSTAGRAM_URL] } : {}),
    priceRange: '$$',
    address: endereco,
    areaServed: { '@type': 'City', name: `${CLINICA.cidade}, ${CLINICA.uf}` },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '12:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '13:30',
        closes: '18:00',
      },
    ],
    availableService: [
      { '@type': 'MedicalProcedure', name: 'Consulta preventiva' },
      { '@type': 'MedicalProcedure', name: 'Clareamento dental' },
      { '@type': 'MedicalProcedure', name: 'Recontorno estético em resina composta' },
    ],
    employee: {
      '@type': 'Person',
      name: 'Isabela Palhares',
      jobTitle: 'Cirurgiã-dentista',
      identifier: CONFIG.CRO,
      ...(hasInstagram ? { sameAs: [CONFIG.INSTAGRAM_URL] } : {}),
      worksFor: { '@type': 'Dentist', name: CLINICA.nome, address: endereco },
    },
  };
}
