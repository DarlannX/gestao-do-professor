/**
 * Formato dos dados guardados no banco (Supabase).
 * Se mudar algo aqui, mude também o arquivo em supabase/migrations.
 */

export type Turma = {
  id: string;
  professora_id: string;
  nome: string;
  ano_letivo: number;
  escola: string | null;
  faixa_etaria: string | null;
  criado_em: string;
};

export type Aluno = {
  id: string;
  professora_id: string;
  turma_id: string;
  nome: string;
  data_nascimento: string | null;
  anotacoes: string | null;
  criado_em: string;
};

export type Observacao = {
  id: string;
  professora_id: string;
  aluno_id: string;
  data: string;
  texto: string;
  campos: CampoDeExperiencia[];
  criado_em: string;
  atualizado_em: string;
};

import type { CampoDeExperiencia } from "./campos-de-experiencia";
