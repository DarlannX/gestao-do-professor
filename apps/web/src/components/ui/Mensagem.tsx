type Props = { tipo: "erro" | "sucesso"; children: React.ReactNode };

export function Mensagem({ tipo, children }: Props) {
  const estilo =
    tipo === "erro" ? "bg-perigo-clara text-perigo" : "bg-primaria-clara text-sucesso";
  return (
    <p role={tipo === "erro" ? "alert" : "status"} className={`rounded-controle px-3 py-2 text-sm ${estilo}`}>
      {children}
    </p>
  );
}
