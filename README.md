# Gestão do Professor

Sistema para professoras da educação infantil registrarem observações das crianças
ao longo do ano e, no futuro, gerarem o relatório anual de desenvolvimento
(uma via para a escola e outra para a família).

## O que já funciona

- **Login**: criar conta com nome, e-mail e senha; entrar e sair.
- **Turmas**: criar, editar e excluir turmas (nome, ano letivo, faixa etária, escola).
- **Crianças**: adicionar crianças em cada turma, editar dados e anotações gerais, excluir.
- **Observações**: registrar o que a criança fez em cada dia, marcar os campos de
  experiência da BNCC, editar e excluir. Elas aparecem da mais recente para a mais antiga.
- **Privacidade**: cada professora só vê os próprios dados. Essa regra fica no próprio
  banco de dados, então vale mesmo se alguém tentar acessar por fora do site.

Ainda **não** tem: geração do relatório em PDF (aguardando o modelo da prefeitura),
fotos, recuperação de senha e o app de celular.

## Como o projeto está organizado

```
apps/web/                 → o site (Next.js)
  src/app/                → cada pasta é uma tela (entrar, turmas, alunos)
  src/components/ui/      → peças visuais (botão, campo, cartão...). Troque aqui o visual do Figma.
  src/app/globals.css     → cores, cantos arredondados e fonte do sistema inteiro
packages/compartilhado/   → regras e listas usadas pelo site e pelo futuro app (ex.: campos da BNCC)
supabase/migrations/      → a estrutura do banco de dados e as regras de privacidade
```

Ferramentas: **Next.js** (site), **Supabase** (banco de dados e login),
**Tailwind** (estilos). Depois, o app de celular será feito com **Expo** dentro de `apps/`,
reaproveitando o mesmo banco e o pacote `compartilhado`.

## Colocar no ar (primeira vez)

1. Crie uma conta grátis em [supabase.com](https://supabase.com) e um projeto novo
   (região: São Paulo).
2. No projeto, abra **SQL Editor**, cole o conteúdo de
   `supabase/migrations/20261207000000_inicial.sql` e clique em **Run**.
3. Em **Authentication → URL Configuration**, coloque o endereço do site em *Site URL*
   e adicione `https://SEU-SITE/auth/confirmar` em *Redirect URLs*.
4. Em [vercel.com](https://vercel.com), importe este repositório do GitHub, escolha
   `apps/web` como *Root Directory* e cadastre as duas variáveis de `apps/web/.env.example`
   (os valores ficam no Supabase em **Project Settings → API Keys** e **Data API**).

## Rodar no computador (para quem for programar)

Precisa de Node.js 20.9 ou mais novo.

```bash
npm install
cp apps/web/.env.example apps/web/.env.local   # preencha com os dados do Supabase
npm run dev                                     # abre em http://localhost:3000
```

Para usar um banco local em vez do online (precisa do Docker):

```bash
npx supabase start    # mostra a URL e a PUBLISHABLE_KEY para o .env.local
```

Outros comandos: `npm run build`, `npm run lint`, `npm run typecheck`.
