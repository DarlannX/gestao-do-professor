import Link from "next/link";
import { exigirProfessora } from "@/lib/auth";
import { sair } from "@/app/entrar/acoes";

/** Moldura das telas internas: cabeçalho com nome e botão de sair. */
export default async function LayoutSistema({ children }: LayoutProps<"/">) {
  const { supabase, professoraId, email } = await exigirProfessora();
  const { data: perfil } = await supabase
    .from("professoras")
    .select("nome")
    .eq("id", professoraId)
    .maybeSingle();

  return (
    <>
      <header className="border-b border-borda bg-superficie">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/turmas" className="font-bold text-primaria">
            Gestão do Professor
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-texto-suave sm:inline">{perfil?.nome || email}</span>
            <form action={sair}>
              <button className="font-semibold text-primaria underline">Sair</button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">{children}</main>
    </>
  );
}
