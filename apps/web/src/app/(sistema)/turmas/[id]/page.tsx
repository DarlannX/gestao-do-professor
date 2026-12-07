import Link from "next/link";
import { notFound } from "next/navigation";
import { Cartao, Campo, Formulario } from "@/components/ui";
import { exigirProfessora } from "@/lib/auth";
import { formatarData } from "@/lib/datas";
import { criarAluno, editarTurma, excluirTurma } from "../../acoes";

export default async function PaginaTurma({ params }: PageProps<"/turmas/[id]">) {
  const { id } = await params;
  const { supabase } = await exigirProfessora();

  const { data: turma } = await supabase
    .from("turmas")
    .select("id, nome, ano_letivo, escola, faixa_etaria")
    .eq("id", id)
    .maybeSingle();
  if (!turma) notFound();

  const { data: alunos } = await supabase
    .from("alunos")
    .select("id, nome, data_nascimento, observacoes(count)")
    .eq("turma_id", id)
    .order("nome");

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href="/turmas" className="text-sm text-primaria underline">← Minhas turmas</Link>
        <h1 className="mt-2 text-2xl font-bold">{turma.nome}</h1>
        <p className="text-texto-suave">
          {[turma.ano_letivo, turma.faixa_etaria, turma.escola].filter(Boolean).join(" · ")}
        </p>
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Crianças ({alunos?.length ?? 0})</h2>
        {alunos && alunos.length > 0 ? (
          <ul className="divide-y divide-borda rounded-cartao border border-borda bg-superficie">
            {alunos.map((a) => (
              <li key={a.id}>
                <Link href={`/alunos/${a.id}`} className="flex items-center justify-between gap-3 p-4 hover:bg-fundo">
                  <span>
                    <span className="font-semibold">{a.nome}</span>
                    {a.data_nascimento && (
                      <span className="block text-sm text-texto-suave">Nasc.: {formatarData(a.data_nascimento)}</span>
                    )}
                  </span>
                  <span className="shrink-0 text-sm text-texto-suave">
                    {a.observacoes[0]?.count ?? 0} observação(ões)
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-texto-suave">Nenhuma criança cadastrada ainda.</p>
        )}
      </section>

      <Cartao>
        <h2 className="mb-3 text-lg font-semibold">Adicionar criança</h2>
        <Formulario acao={criarAluno.bind(null, turma.id)} textoBotao="Adicionar">
          <Campo rotulo="Nome completo" name="nome" required />
          <Campo rotulo="Data de nascimento (opcional)" name="data_nascimento" type="date" />
        </Formulario>
      </Cartao>

      <details className="rounded-cartao border border-borda bg-superficie p-4">
        <summary className="cursor-pointer font-semibold">Editar ou excluir turma</summary>
        <Formulario acao={editarTurma.bind(null, turma.id)} textoBotao="Salvar alterações" className="mt-4">
          <Campo rotulo="Nome da turma" name="nome" defaultValue={turma.nome} required />
          <div className="grid gap-3 sm:grid-cols-2">
            <Campo rotulo="Ano letivo" name="ano_letivo" type="number" defaultValue={turma.ano_letivo} required />
            <Campo rotulo="Faixa etária" name="faixa_etaria" defaultValue={turma.faixa_etaria ?? ""} />
          </div>
          <Campo rotulo="Escola" name="escola" defaultValue={turma.escola ?? ""} />
        </Formulario>
        <div className="mt-6 border-t border-borda pt-4">
          <p className="mb-2 text-sm text-texto-suave">
            Excluir a turma apaga também todas as crianças e observações dela. Não dá para desfazer.
          </p>
          <Formulario acao={excluirTurma.bind(null, turma.id)} textoBotao="Excluir turma" textoEnviando="Excluindo..." varianteBotao="perigo">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" required /> Entendo que isso apaga tudo desta turma
            </label>
          </Formulario>
        </div>
      </details>
    </div>
  );
}
