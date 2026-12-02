import { CONFIG, hasInstagram } from '../config';
import { CLINICA } from '../content';

/** Dados estruturados (schema.org) para a busca do Google.
 *  Gerados a partir do CONFIG, para não existir informação duplicada. */
export function SeoSchema() {
  const telefone = CONFIG.WHATSAPP_NUMBER.includes('X')
    ? undefined
    : `+${CONFIG.WHATSAPP_NUMBER}`;

  const dados = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${CONFIG.SITE_URL}/#clinica`,
    name: 'Dra. Isabela Palhares — Estética Dental',
    description:
      'Cirurgiã-dentista com foco em estética dental: clareamento e facetas em resina composta, em Patos de Minas — MG.',
    url: CONFIG.SITE_URL,
    image: `${CONFIG.SITE_URL}/assets/img/og-capa.jpg`,
    logo: `${CONFIG.SITE_URL}/assets/img/monograma.png`,
    ...(telefone ? { telephone: telefone } : {}),
    ...(hasInstagram ? { sameAs: [CONFIG.INSTAGRAM_URL] } : {}),
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINICA.rua,
      addressLocality: CLINICA.cidade,
      addressRegion: CLINICA.uf,
      addressCountry: CLINICA.pais,
    },
    areaServed: {
      '@type': 'City',
      name: `${CLINICA.cidade} — ${CLINICA.uf}`,
    },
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
      worksFor: {
        '@type': 'Dentist',
        name: CLINICA.nome,
        address: {
          '@type': 'PostalAddress',
          streetAddress: CLINICA.rua,
          addressLocality: CLINICA.cidade,
          addressRegion: CLINICA.uf,
          addressCountry: CLINICA.pais,
        },
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }}
    />
  );
}
