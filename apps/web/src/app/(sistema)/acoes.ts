"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ehCampoValido } from "@gestao/compartilhado";
import { exigirProfessora } from "@/lib/auth";
import { texto, textoOuNulo, type EstadoFormulario } from "@/lib/estado-formulario";

// Todas as ações conferem o login. Além disso, o banco (RLS) bloqueia
// qualquer tentativa de mexer em dados de outra professora.

const ERRO_GENERICO = "Não foi possível salvar. Tente de novo.";

function lerAno(formData: FormData) {
  const ano = Number(texto(formData, "ano_letivo"));
  return Number.isInteger(ano) && ano >= 2000 && ano <= 2100 ? ano : null;
}

function lerDataValida(valor: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(valor) && !Number.isNaN(Date.parse(valor)) ? valor : null;
}

// ---------- Turmas ----------

export async function criarTurma(_: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const { supabase } = await exigirProfessora();
  const nome = texto(formData, "nome");
  const ano = lerAno(formData);
  if (!nome) return { erro: "Dê um nome para a turma." };
  if (!ano) return { erro: "Informe um ano letivo válido." };

  const { error } = await supabase.from("turmas").insert({
    nome,
    ano_letivo: ano,
    escola: textoOuNulo(formData, "escola"),
    faixa_etaria: textoOuNulo(formData, "faixa_etaria"),
  });
  if (error) return { erro: ERRO_GENERICO };
  revalidatePath("/turmas");
  return { sucesso: `Turma "${nome}" criada.` };
}

export async function editarTurma(id: string, _: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const { supabase } = await exigirProfessora();
  const nome = texto(formData, "nome");
  const ano = lerAno(formData);
  if (!nome) return { erro: "Dê um nome para a turma." };
  if (!ano) return { erro: "Informe um ano letivo válido." };

  const { error } = await supabase
    .from("turmas")
    .update({
      nome,
      ano_letivo: ano,
      escola: textoOuNulo(formData, "escola"),
      faixa_etaria: textoOuNulo(formData, "faixa_etaria"),
    })
    .eq("id", id);
  if (error) return { erro: ERRO_GENERICO };
  revalidatePath(`/turmas/${id}`);
  return { sucesso: "Turma atualizada." };
}

export async function excluirTurma(id: string): Promise<EstadoFormulario> {
  const { supabase } = await exigirProfessora();
  const { error } = await supabase.from("turmas").delete().eq("id", id);
  if (error) return { erro: "Não foi possível excluir a turma." };
  revalidatePath("/turmas");
  redirect("/turmas");
}

// ---------- Alunos ----------

export async function criarAluno(turmaId: string, _: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const { supabase } = await exigirProfessora();
  const nome = texto(formData, "nome");
  if (!nome) return { erro: "Escreva o nome da criança." };
  const nascimento = texto(formData, "data_nascimento");

  const { error } = await supabase.from("alunos").insert({
    turma_id: turmaId,
    nome,
    data_nascimento: nascimento ? lerDataValida(nascimento) : null,
  });
  if (error) return { erro: ERRO_GENERICO };
  revalidatePath(`/turmas/${turmaId}`);
  return { sucesso: `${nome} foi adicionada(o) à turma.` };
}

export async function editarAluno(id: string, _: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const { supabase } = await exigirProfessora();
  const nome = texto(formData, "nome");
  if (!nome) return { erro: "Escreva o nome da criança." };
  const nascimento = texto(formData, "data_nascimento");

  const { error } = await supabase
    .from("alunos")
    .update({
      nome,
      data_nascimento: nascimento ? lerDataValida(nascimento) : null,
      anotacoes: textoOuNulo(formData, "anotacoes"),
    })
    .eq("id", id);
  if (error) return { erro: ERRO_GENERICO };
  revalidatePath(`/alunos/${id}`);
  return { sucesso: "Dados atualizados." };
}

export async function excluirAluno(id: string, turmaId: string): Promise<EstadoFormulario> {
  const { supabase } = await exigirProfessora();
  const { error } = await supabase.from("alunos").delete().eq("id", id);
  if (error) return { erro: "Não foi possível excluir." };
  revalidatePath(`/turmas/${turmaId}`);
  redirect(`/turmas/${turmaId}`);
}

// ---------- Observações ----------

function lerObservacao(formData: FormData) {
  const textoObs = texto(formData, "texto");
  const data = lerDataValida(texto(formData, "data"));
  const campos = formData.getAll("campos").map(String).filter(ehCampoValido);
  return { texto: textoObs, data, campos };
}

export async function criarObservacao(alunoId: string, _: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const { supabase } = await exigirProfessora();
  const obs = lerObservacao(formData);
  if (!obs.texto) return { erro: "Escreva a observação." };
  if (!obs.data) return { erro: "Escolha uma data válida." };

  const { error } = await supabase.from("observacoes").insert({ aluno_id: alunoId, ...obs });
  if (error) return { erro: ERRO_GENERICO };
  revalidatePath(`/alunos/${alunoId}`);
  return { sucesso: "Observação registrada." };
}

export async function editarObservacao(
  id: string,
  alunoId: string,
  _: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const { supabase } = await exigirProfessora();
  const obs = lerObservacao(formData);
  if (!obs.texto) return { erro: "Escreva a observação." };
  if (!obs.data) return { erro: "Escolha uma data válida." };

  const { error } = await supabase.from("observacoes").update(obs).eq("id", id);
  if (error) return { erro: ERRO_GENERICO };
  revalidatePath(`/alunos/${alunoId}`);
  return { sucesso: "Observação atualizada." };
}

export async function excluirObservacao(id: string, alunoId: string): Promise<EstadoFormulario> {
  const { supabase } = await exigirProfessora();
  const { error } = await supabase.from("observacoes").delete().eq("id", id);
  if (error) return { erro: "Não foi possível excluir." };
  revalidatePath(`/alunos/${alunoId}`);
  return {};
}
