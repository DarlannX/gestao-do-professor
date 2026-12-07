import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { lerConfigSupabase } from "./config";

/** Conexão com o Supabase usada nas páginas e ações do servidor. */
export async function criarClienteSupabase() {
  const cookieStore = await cookies();
  const { url, chave } = lerConfigSupabase();

  return createServerClient(url, chave, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Páginas não podem gravar cookies; o proxy.ts cuida de renovar a sessão.
        }
      },
    },
  });
}
