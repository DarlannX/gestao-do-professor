/** Resposta que toda ação de formulário devolve para a tela. */
export type EstadoFormulario = {
  erro?: string;
  sucesso?: string;
};

export const ESTADO_INICIAL: EstadoFormulario = {};

export function texto(formData: FormData, campo: string) {
  const valor = formData.get(campo);
  return typeof valor === "string" ? valor.trim() : "";
}

export function textoOuNulo(formData: FormData, campo: string) {
  return texto(formData, campo) || null;
}
