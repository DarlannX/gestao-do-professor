import Link from "next/link";
import { notFound } from "next/navigation";
import { CAMPOS_DE_EXPERIENCIA, ehCampoValido } from "@gestao/compartilhado";
import { AreaDeTexto, Campo, Cartao, Formulario } from "@/components/ui";
import { EscolhaCampos } from "@/components/EscolhaCampos";
import { exigirProfessora } from "@/lib/auth";
import { formatarData, hojeISO } from "@/lib/datas";
import { criarObservacao, editarAluno, editarObservacao, excluirAluno, excluirObservacao } from "../../acoes";

export default async function PaginaAluno({ params }: PageProps<"/alunos/[id]">) {
  const { id } = await params;
  const { supabase } = await exigirProfessora();

  const { data: aluno } = await supabase
    .from("alunos")
    .select("id, nome, data_nascimento, anotacoes, turma:turmas(id, nome)")
    .eq("id", id)
    .maybeSingle();
  if (!aluno) notFound();
  const turma = Array.isArray(aluno.turma) ? aluno.turma[0] : aluno.turma;

  const { data: observacoes } = await supabase
    .from("observacoes")
    .select("id, data, texto, campos")
    .eq("aluno_id", id)
    .order("data", { ascending: false })
    .order("criado_em", { ascending: false });

  return (
    <div className="flex flex-col gap-6">
      <div>
        {turma && (
          <Link href={`/turmas/${turma.id}`} className="text-sm text-primaria underline">← {turma.nome}</Link>
        )}
        <h1 className="mt-2 text-2xl font-bold">{aluno.nome}</h1>
        {aluno.data_nascimento && (
          <p className="text-texto-suave">Nascimento: {formatarData(aluno.data_nascimento)}</p>
        )}
      </div>

      <Cartao>
        <h2 className="mb-3 text-lg font-semibold">Nova observação</h2>
        <Formulario acao={criarObservacao.bind(null, aluno.id)} textoBotao="Registrar observação">
          <Campo rotulo="Data" name="data" type="date" defaultValue={hojeISO()} required className="max-w-48" />
          <AreaDeTexto rotulo="O que você observou?" name="texto" required placeholder="Ex.: Hoje montou um quebra-cabeça de 12 peças sozinho e explicou aos colegas como fez." />
          <EscolhaCampos />
        </Formulario>
      </Cartao>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Observações ({observacoes?.length ?? 0})</h2>
        {observacoes && observacoes.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {observacoes.map((o) => {
              const campos = (o.campos as string[]).filter(ehCampoValido);
              return (
                <li key={o.id}>
                  <Cartao>
                    <p className="text-sm font-semibold text-texto-suave">{formatarData(o.data)}</p>
                    <p className="mt-1 whitespace-pre-wrap">{o.texto}</p>
                    {campos.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {campos.map((c) => (
                          <li key={c} className="rounded-full bg-primaria-clara px-3 py-1 text-xs text-primaria-escura">
                            {CAMPOS_DE_EXPERIENCIA[c]}
                          </li>
                        ))}
                      </ul>
                    )}
                    <details className="mt-3">
                      <summary className="cursor-pointer text-sm text-primaria underline">Editar</summary>
                      <Formulario acao={editarObservacao.bind(null, o.id, aluno.id)} textoBotao="Salvar" className="mt-3">
                        <Campo rotulo="Data" name="data" type="date" defaultValue={o.data} required className="max-w-48" id={`data-${o.id}`} />
                        <AreaDeTexto rotulo="Observação" name="texto" defaultValue={o.texto} required id={`texto-${o.id}`} />
                        <EscolhaCampos marcados={campos} />
                      </Formulario>
                      <Formulario acao={excluirObservacao.bind(null, o.id, aluno.id)} textoBotao="Excluir observação" textoEnviando="Excluindo..." varianteBotao="secundario" className="mt-3" />
                    </details>
                  </Cartao>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-texto-suave">Nenhuma observação ainda. Registre a primeira acima.</p>
        )}
      </section>

      <details className="rounded-cartao border border-borda bg-superficie p-4">
        <summary className="cursor-pointer font-semibold">Dados da criança</summary>
        <Formulario acao={editarAluno.bind(null, aluno.id)} textoBotao="Salvar alterações" className="mt-4">
          <Campo rotulo="Nome completo" name="nome" defaultValue={aluno.nome} required />
          <Campo rotulo="Data de nascimento" name="data_nascimento" type="date" defaultValue={aluno.data_nascimento ?? ""} />
          <AreaDeTexto rotulo="Anotações gerais (alergias, contexto familiar, etc.)" name="anotacoes" defaultValue={aluno.anotacoes ?? ""} />
        </Formulario>
        <div className="mt-6 border-t border-borda pt-4">
          <p className="mb-2 text-sm text-texto-suave">
            Excluir a criança apaga também todas as observações dela. Não dá para desfazer.
          </p>
          <Formulario acao={excluirAluno.bind(null, aluno.id, turma?.id ?? "")} textoBotao="Excluir criança" textoEnviando="Excluindo..." varianteBotao="perigo">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" required /> Entendo que isso apaga as observações desta criança
            </label>
          </Formulario>
        </div>
      </details>
    </div>
  );
}
