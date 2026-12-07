/**
 * Os 5 campos de experiência da BNCC para a Educação Infantil.
 * A professora pode marcar um ou mais campos em cada observação,
 * o que vai ajudar a organizar o relatório anual depois.
 */
export const CAMPOS_DE_EXPERIENCIA = {
  eu_outro_nos: "O eu, o outro e o nós",
  corpo_gestos: "Corpo, gestos e movimentos",
  tracos_sons: "Traços, sons, cores e formas",
  escuta_fala: "Escuta, fala, pensamento e imaginação",
  espacos_tempos: "Espaços, tempos, quantidades, relações e transformações",
} as const;

export type CampoDeExperiencia = keyof typeof CAMPOS_DE_EXPERIENCIA;

export const LISTA_CAMPOS = Object.entries(CAMPOS_DE_EXPERIENCIA).map(
  ([valor, nome]) => ({ valor: valor as CampoDeExperiencia, nome }),
);

export function ehCampoValido(valor: string): valor is CampoDeExperiencia {
  return valor in CAMPOS_DE_EXPERIENCIA;
}
