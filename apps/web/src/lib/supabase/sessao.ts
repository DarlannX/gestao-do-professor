import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { lerConfigSupabase } from "./config";

const ROTAS_PUBLICAS = ["/entrar", "/auth"];

/**
 * Roda antes de cada página: renova o login da professora
 * e manda para /entrar quem não estiver logado.
 */
export async function atualizarSessao(request: NextRequest) {
  let resposta = NextResponse.next({ request });
  const { url, chave } = lerConfigSupabase();

  const supabase = createServerClient(url, chave, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        resposta = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          resposta.cookies.set(name, value, options),
        );
        Object.entries(headers ?? {}).forEach(([k, v]) => resposta.headers.set(k, v));
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const logada = Boolean(data?.claims);
  const caminho = request.nextUrl.pathname;
  const ehPublica = ROTAS_PUBLICAS.some((r) => caminho.startsWith(r));

  if (!logada && !ehPublica) {
    const destino = request.nextUrl.clone();
    destino.pathname = "/entrar";
    destino.search = "";
    return NextResponse.redirect(destino);
  }

  return resposta;
}
