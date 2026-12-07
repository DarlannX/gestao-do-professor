import { LISTA_CAMPOS, type CampoDeExperiencia } from "@gestao/compartilhado";

/** Caixinhas para marcar os campos de experiência (BNCC) de uma observação. */
export function EscolhaCampos({ marcados = [] }: { marcados?: CampoDeExperiencia[] }) {
  return (
    <fieldset className="flex flex-col gap-1">
      <legend className="mb-1 text-sm font-semibold">Campos de experiência (opcional)</legend>
      <div className="flex flex-wrap gap-2">
        {LISTA_CAMPOS.map((c) => (
          <label
            key={c.valor}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-borda px-3 py-1 text-sm has-[:checked]:border-primaria has-[:checked]:bg-primaria-clara"
          >
            <input type="checkbox" name="campos" value={c.valor} defaultChecked={marcados.includes(c.valor)} className="accent-primaria" />
            {c.nome}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
