import type { HTMLAttributes } from "react";

export function Cartao({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-cartao border border-borda bg-superficie p-4 sm:p-5 ${className}`}
      {...props}
    />
  );
}
