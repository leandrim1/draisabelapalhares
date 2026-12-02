/* ===========================================================================
   CONFIGURAÇÃO DO SITE — Dra. Isabela Palhares
   ---------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para colocar o site no ar.
   Todos os links de WhatsApp, o CRO e o Instagram são gerados a partir daqui.
   =========================================================================== */

export const CONFIG = {
  /** Número de WhatsApp no formato internacional, somente dígitos.
   *  55 (Brasil) + 34 (DDD) + 99198-1265. */
  WHATSAPP_NUMBER: '5534991981265',

  /** Registro no Conselho Regional de Odontologia.
   *  Pré-preenchido a partir da bio do Instagram e da marca-d'água das fotos
   *  ("CRO/MG 66094"). >>> CONFIRMAR antes de publicar <<< */
  CRO: 'CRO-MG 66094',

  /** URL completa do perfil no Instagram.
   *  Use '#' para esconder o ícone do Instagram no site. */
  INSTAGRAM_URL: 'https://www.instagram.com/draisabelapalhares',

  /** Domínio final do site — usado nas meta tags de compartilhamento (Open Graph). */
  SITE_URL: 'https://draisabelapalhares.com.br',
} as const;

/** Monta um link de WhatsApp com mensagem pré-preenchida. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** O Instagram só aparece quando uma URL real for configurada. */
export const hasInstagram = CONFIG.INSTAGRAM_URL.trim() !== '#' && CONFIG.INSTAGRAM_URL.trim() !== '';
