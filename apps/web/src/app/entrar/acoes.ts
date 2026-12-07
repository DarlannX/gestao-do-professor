"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { criarClienteSupabase } from "@/lib/supabase/servidor";
import { texto, type EstadoFormulario } from "@/lib/estado-formulario";

export async function entrar(_: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const email = texto(formData, "email");
  const senha = texto(formData, "senha");
  if (!email || !senha) return { erro: "Preencha e-mail e senha." };

  const supabase = await criarClienteSupabase();
  const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
  if (error) {
    if (error.code === "email_not_confirmed") {
      return { erro: "Confirme seu e-mail antes de entrar. Procure a mensagem na sua caixa de entrada." };
    }
    return { erro: "E-mail ou senha incorretos." };
  }
  redirect("/turmas");
}

export async function criarConta(_: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const nome = texto(formData, "nome");
  const email = texto(formData, "email");
  const senha = texto(formData, "senha");
  if (!nome || !email || !senha) return { erro: "Preencha todos os campos." };
  if (senha.length < 8) return { erro: "A senha precisa ter pelo menos 8 caracteres." };

  const origem = (await headers()).get("origin") ?? "";
  const supabase = await criarClienteSupabase();
  const { data, error } = await supabase.auth.signUp({
    email,
    password: senha,
    options: { data: { nome }, emailRedirectTo: `${origem}/auth/confirmar` },
  });
  if (error) {
    if (error.code === "user_already_exists") return { erro: "Já existe uma conta com este e-mail." };
    if (error.code === "weak_password") return { erro: "Senha fraca. Use letras e números." };
    return { erro: "Não foi possível criar a conta. Tente de novo." };
  }
  // Se o Supabase não exigir confirmação por e-mail, já entra direto
  if (data.session) redirect("/turmas");
  return { sucesso: "Conta criada! Enviamos um e-mail de confirmação. Clique no link para entrar." };
}

export async function sair() {
  const supabase = await criarClienteSupabase();
  await supabase.auth.signOut();
  redirect("/entrar");
}
