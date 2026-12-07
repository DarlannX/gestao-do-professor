import { redirect } from "next/navigation";
import { criarClienteSupabase } from "@/lib/supabase/servidor";

/**
 * Garante que há uma professora logada. Use no começo de toda página
 * e de toda ação que mexe com dados. Se não estiver logada, vai para /entrar.
 */
export async function exigirProfessora() {
  const supabase = await criarClienteSupabase();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) redirect("/entrar");
  return {
    supabase,
    professoraId: claims.sub,
    email: (claims.email as string | undefined) ?? "",
  };
}
