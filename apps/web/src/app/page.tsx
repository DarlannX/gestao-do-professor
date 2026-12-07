import { redirect } from "next/navigation";

// A página inicial leva direto para as turmas (ou para o login, via proxy.ts).
export default function Inicio() {
  redirect("/turmas");
}
