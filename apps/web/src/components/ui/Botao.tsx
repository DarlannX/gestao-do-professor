import type { ButtonHTMLAttributes } from "react";

type Variante = "primario" | "secundario" | "perigo";

const estilos: Record<Variante, string> = {
  primario: "bg-primaria text-white hover:bg-primaria-escura",
  secundario: "bg-superficie text-texto border border-borda hover:bg-fundo",
  perigo: "bg-perigo text-white hover:opacity-90",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante };

export function Botao({ variante = "primario", className = "", ...props }: Props) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-controle px-4 py-2 text-sm font-semibold transition disabled:opacity-60 ${estilos[variante]} ${className}`}
      {...props}
    />
  );
}
