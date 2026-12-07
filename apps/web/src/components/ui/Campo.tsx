import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const estiloControle =
  "w-full rounded-controle border border-borda bg-superficie px-3 py-2 text-base outline-none focus:border-primaria focus:ring-2 focus:ring-primaria-clara";

type CampoProps = InputHTMLAttributes<HTMLInputElement> & { rotulo: string; name: string };

/** Caixa de texto com rótulo (nome, e-mail, data...). */
export function Campo({ rotulo, name, id, className = "", ...props }: CampoProps) {
  const idCampo = id ?? `campo-${name}`;
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={idCampo} className="text-sm font-semibold">
        {rotulo}
      </label>
      <input id={idCampo} name={name} className={estiloControle} {...props} />
    </div>
  );
}

type AreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { rotulo: string; name: string };

/** Caixa de texto grande, para observações. */
export function AreaDeTexto({ rotulo, name, id, className = "", ...props }: AreaProps) {
  const idCampo = id ?? `campo-${name}`;
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={idCampo} className="text-sm font-semibold">
        {rotulo}
      </label>
      <textarea id={idCampo} name={name} rows={4} className={estiloControle} {...props} />
    </div>
  );
}
