import Link from "next/link";
import { Cartao, Campo, Formulario } from "@/components/ui";
import { criarConta, entrar } from "./acoes";

export default async function PaginaEntrar({ searchParams }: PageProps<"/entrar">) {
  const { modo, erro } = await searchParams;
  const criando = modo === "criar";

  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <Cartao className="w-full max-w-sm">
        <h1 className="mb-1 text-2xl font-bold">Gestão do Professor</h1>
        <p className="mb-5 text-sm text-texto-suave">
          {criando ? "Crie sua conta para começar." : "Entre para registrar as observações da sua turma."}
        </p>

        {erro === "link" && (
          <p role="alert" className="mb-3 rounded-controle bg-perigo-clara px-3 py-2 text-sm text-perigo">
            O link de confirmação expirou ou já foi usado. Tente entrar ou crie a conta de novo.
          </p>
        )}

        {criando ? (
          <Formulario acao={criarConta} textoBotao="Criar conta" textoEnviando="Criando...">
            <Campo rotulo="Seu nome" name="nome" autoComplete="name" required />
            <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" required />
            <Campo rotulo="Senha (mínimo 8 caracteres)" name="senha" type="password" autoComplete="new-password" minLength={8} required />
          </Formulario>
        ) : (
          <Formulario acao={entrar} textoBotao="Entrar" textoEnviando="Entrando...">
            <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" required />
            <Campo rotulo="Senha" name="senha" type="password" autoComplete="current-password" required />
          </Formulario>
        )}

        <p className="mt-5 text-sm">
          {criando ? (
            <>Já tem conta? <Link className="font-semibold text-primaria underline" href="/entrar">Entrar</Link></>
          ) : (
            <>Primeira vez aqui? <Link className="font-semibold text-primaria underline" href="/entrar?modo=criar">Criar conta</Link></>
          )}
        </p>
      </Cartao>
    </main>
  );
}
