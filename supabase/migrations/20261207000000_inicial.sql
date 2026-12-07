-- Estrutura inicial do banco: professoras, turmas, alunos e observações.
-- Regra principal de segurança: cada professora só enxerga e altera os próprios dados.

-- Perfil da professora (complementa o login do Supabase)
create table public.professoras (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text,
  criado_em timestamptz not null default now()
);

-- Cria o perfil automaticamente quando alguém cria uma conta
create function public.criar_perfil_professora()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.professoras (id, nome)
  values (new.id, new.raw_user_meta_data ->> 'nome');
  return new;
end;
$$;

create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.criar_perfil_professora();

create table public.turmas (
  id uuid primary key default gen_random_uuid(),
  professora_id uuid not null default auth.uid() references public.professoras (id) on delete cascade,
  nome text not null check (char_length(trim(nome)) between 1 and 120),
  ano_letivo int not null check (ano_letivo between 2000 and 2100),
  escola text,
  faixa_etaria text,
  criado_em timestamptz not null default now()
);

create table public.alunos (
  id uuid primary key default gen_random_uuid(),
  professora_id uuid not null default auth.uid() references public.professoras (id) on delete cascade,
  turma_id uuid not null references public.turmas (id) on delete cascade,
  nome text not null check (char_length(trim(nome)) between 1 and 160),
  data_nascimento date,
  anotacoes text,
  criado_em timestamptz not null default now()
);

create table public.observacoes (
  id uuid primary key default gen_random_uuid(),
  professora_id uuid not null default auth.uid() references public.professoras (id) on delete cascade,
  aluno_id uuid not null references public.alunos (id) on delete cascade,
  data date not null default current_date,
  texto text not null check (char_length(trim(texto)) between 1 and 5000),
  campos text[] not null default '{}' check (
    campos <@ array['eu_outro_nos', 'corpo_gestos', 'tracos_sons', 'escuta_fala', 'espacos_tempos']
  ),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index turmas_professora_idx on public.turmas (professora_id);
create index alunos_turma_idx on public.alunos (turma_id);
create index alunos_professora_idx on public.alunos (professora_id);
create index observacoes_aluno_data_idx on public.observacoes (aluno_id, data desc);
create index observacoes_professora_idx on public.observacoes (professora_id);

create function public.marcar_atualizacao()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.atualizado_em = now();
  return new;
end;
$$;

create trigger observacoes_atualizado_em
  before update on public.observacoes
  for each row execute function public.marcar_atualizacao();

-- Segurança por linha (RLS): ninguém vê dados de outra professora
alter table public.professoras enable row level security;
alter table public.turmas enable row level security;
alter table public.alunos enable row level security;
alter table public.observacoes enable row level security;

create policy "professora vê o próprio perfil" on public.professoras
  for select to authenticated using ((select auth.uid()) = id);
create policy "professora edita o próprio perfil" on public.professoras
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "professora gerencia suas turmas" on public.turmas
  for all to authenticated
  using ((select auth.uid()) = professora_id)
  with check ((select auth.uid()) = professora_id);

-- Aluno só pode ser colocado numa turma que é da própria professora
create policy "professora gerencia seus alunos" on public.alunos
  for all to authenticated
  using ((select auth.uid()) = professora_id)
  with check (
    (select auth.uid()) = professora_id
    and exists (
      select 1 from public.turmas t
      where t.id = turma_id and t.professora_id = (select auth.uid())
    )
  );

-- Observação só pode ser feita para um aluno da própria professora
create policy "professora gerencia suas observações" on public.observacoes
  for all to authenticated
  using ((select auth.uid()) = professora_id)
  with check (
    (select auth.uid()) = professora_id
    and exists (
      select 1 from public.alunos a
      where a.id = aluno_id and a.professora_id = (select auth.uid())
    )
  );
