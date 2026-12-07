import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 p-4 text-center">
      <h1 className="text-2xl font-bold">Página não encontrada</h1>
      <p className="text-texto-suave">Talvez ela tenha sido excluída, ou o link esteja errado.</p>
      <Link href="/turmas" className="font-semibold text-primaria underline">Voltar para as turmas</Link>
    </main>
  );
}
