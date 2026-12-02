/* ===========================================================================
   CONFIGURAÇÃO DO SITE — Dra. Isabela Palhares
   ---------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para colocar o site no ar.
   Todos os links de WhatsApp, o CRO e o Instagram são gerados a partir daqui.
   =========================================================================== */

export const CONFIG = {
  /** Número de WhatsApp no formato internacional, somente dígitos.
   *  Ex.: (34) 99999-9999 em Patos de Minas → '5534999999999'
   *  >>> PREENCHER <<< enquanto estiver com 'X' os links não funcionam. */
  WHATSAPP_NUMBER: '55XXXXXXXXXXX',

  /** Registro no Conselho Regional de Odontologia.
   *  Pré-preenchido a partir da bio do Instagram e da marca-d'água das fotos
   *  ("CRO/MG 66094"). >>> CONFIRMAR antes de publicar <<< */
  CRO: 'CRO-MG 66094',

  /** URL completa do perfil no Instagram (ex.: 'https://instagram.com/usuario').
   *  Mantenha '#' para esconder o ícone do Instagram no site. */
  INSTAGRAM_URL: '#',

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
