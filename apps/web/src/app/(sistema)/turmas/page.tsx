import Link from "next/link";
import { Cartao, Campo, Formulario } from "@/components/ui";
import { exigirProfessora } from "@/lib/auth";
import { anoAtual } from "@/lib/datas";
import { criarTurma } from "../acoes";

export default async function PaginaTurmas() {
  const { supabase } = await exigirProfessora();
  const { data: turmas } = await supabase
    .from("turmas")
    .select("id, nome, ano_letivo, escola, faixa_etaria, alunos(count)")
    .order("ano_letivo", { ascending: false })
    .order("nome");

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Minhas turmas</h1>

      {turmas && turmas.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2">
          {turmas.map((t) => (
            <li key={t.id}>
              <Link href={`/turmas/${t.id}`} className="block rounded-cartao border border-borda bg-superficie p-4 hover:border-primaria">
                <p className="font-semibold">{t.nome}</p>
                <p className="text-sm text-texto-suave">
                  {[t.ano_letivo, t.faixa_etaria, t.escola].filter(Boolean).join(" · ")}
                </p>
                <p className="mt-2 text-sm">{t.alunos[0]?.count ?? 0} criança(s)</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-texto-suave">Você ainda não tem turmas. Crie a primeira abaixo.</p>
      )}

      <Cartao>
        <h2 className="mb-3 text-lg font-semibold">Nova turma</h2>
        <Formulario acao={criarTurma} textoBotao="Criar turma">
          <Campo rotulo="Nome da turma" name="nome" placeholder="Ex.: Infantil 4 B" required />
          <div className="grid gap-3 sm:grid-cols-2">
            <Campo rotulo="Ano letivo" name="ano_letivo" type="number" defaultValue={anoAtual()} required />
            <Campo rotulo="Faixa etária (opcional)" name="faixa_etaria" placeholder="Ex.: 4 a 5 anos" />
          </div>
          <Campo rotulo="Escola (opcional)" name="escola" />
        </Formulario>
      </Cartao>
    </div>
  );
}
