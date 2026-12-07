/** Lê o endereço e a chave pública do Supabase do arquivo .env.local */
export function lerConfigSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !chave) {
    throw new Error(
      "Faltam as chaves do Supabase. Copie apps/web/.env.example para apps/web/.env.local e preencha (veja o README).",
    );
  }
  return { url, chave };
}
