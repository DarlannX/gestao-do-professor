/**
 * Endereço e chave pública do Supabase.
 *
 * Primeiro tenta ler as variáveis de ambiente (Vercel ou .env.local).
 * Se estiverem vazias ou com formato inválido (ex.: coladas com aspas),
 * usa os valores do projeto oficial abaixo.
 *
 * Esses dois valores são PÚBLICOS por natureza: o navegador de qualquer
 * visitante já os recebe. A proteção dos dados fica nas regras do banco (RLS).
 * Nunca coloque aqui a chave que começa com "sb_secret_".
 */
const PADRAO = {
  url: "https://zdeywgdlepkykunyiiuj.supabase.co",
  chave: "sb_publishable_JpPXoVhAwlwyrRQ9KREr4A_5emKCcgl",
};

function limpar(valor: string | undefined) {
  return (valor ?? "").trim().replace(/^["']|["']$/g, "").trim();
}

function urlValida(valor: string) {
  try {
    const u = new URL(valor);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export function lerConfigSupabase() {
  const url = limpar(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const chave = limpar(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

  if (urlValida(url) && chave) return { url: url.replace(/\/+$/, ""), chave };

  if (url || chave) {
    console.warn(
      "[supabase] Variáveis de ambiente vazias ou inválidas; usando o projeto padrão definido em lib/supabase/config.ts.",
    );
  }
  return PADRAO;
}
