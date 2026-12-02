/* ===========================================================================
   CONFIGURAÇÃO DO SITE DA DRA. ISABELA PALHARES
   ---------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para colocar o site no ar.
   Todos os links de WhatsApp, o CRO e o Instagram são gerados a partir daqui.
   =========================================================================== */

export const CONFIG = {
  /** Número de WhatsApp no formato internacional, somente dígitos.
   *  55 (Brasil) + 34 (DDD) + 99198-1265. */
  WHATSAPP_NUMBER: '5534991981265',

  /** Registro no Conselho Regional de Odontologia, confirmado pela Dra.
   *  Isabela, na mesma grafia usada na bio do Instagram. */
  CRO: 'CRO|MG 66094',

  /** URL completa do perfil no Instagram.
   *  Use '#' para esconder o ícone do Instagram no site. */
  INSTAGRAM_URL: 'https://www.instagram.com/draisabelapalhares',

  /** Endereço final do site.
   *
   *  Deixe vazio enquanto não houver domínio próprio: na Vercel o endereço de
   *  produção (algo como draisabelapalhares.vercel.app) é detectado sozinho
   *  durante o build e usado no canonical, no compartilhamento e no sitemap.
   *
   *  Quando o domínio for registrado, basta escrever aqui, com https e sem
   *  barra no fim: 'https://draisabelapalhares.com.br'. */
  SITE_URL: '',
} as const;

/** Monta um link de WhatsApp com mensagem pré-preenchida. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** O Instagram só aparece quando uma URL real for configurada. */
export const hasInstagram = CONFIG.INSTAGRAM_URL.trim() !== '#' && CONFIG.INSTAGRAM_URL.trim() !== '';
