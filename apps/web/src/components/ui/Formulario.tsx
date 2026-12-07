"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import type { EstadoFormulario } from "@/lib/estado-formulario";
import { Botao } from "./Botao";
import { Mensagem } from "./Mensagem";

type Props = {
  acao: (estado: EstadoFormulario, formData: FormData) => Promise<EstadoFormulario>;
  textoBotao: string;
  textoEnviando?: string;
  varianteBotao?: "primario" | "secundario" | "perigo";
  children?: React.ReactNode;
  className?: string;
};

/**
 * Formulário padrão: mostra erros, desativa o botão enquanto salva
 * e limpa os campos depois de salvar com sucesso.
 */
export function Formulario({
  acao,
  textoBotao,
  textoEnviando = "Salvando...",
  varianteBotao = "primario",
  children,
  className = "",
}: Props) {
  const [estado, acaoDoForm, enviando] = useActionState(acao, {});
  const formRef = useRef<HTMLFormElement>(null);

  // Só limpa os campos quando deu certo; se der erro, a professora não perde o que digitou.
  useEffect(() => {
    if (estado.sucesso) formRef.current?.reset();
  }, [estado]);

  function aoEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    startTransition(() => acaoDoForm(dados));
  }

  return (
    <form ref={formRef} onSubmit={aoEnviar} className={`flex flex-col gap-3 ${className}`}>
      {children}
      {estado.erro && <Mensagem tipo="erro">{estado.erro}</Mensagem>}
      {estado.sucesso && <Mensagem tipo="sucesso">{estado.sucesso}</Mensagem>}
      <div>
        <Botao type="submit" variante={varianteBotao} disabled={enviando}>
          {enviando ? textoEnviando : textoBotao}
        </Botao>
      </div>
    </form>
  );
}
