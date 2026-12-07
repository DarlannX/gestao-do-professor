import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";

const fontePrincipal = Nunito_Sans({
  variable: "--font-principal",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gestão do Professor",
  description: "Observações dos alunos e relatórios de desenvolvimento da educação infantil.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${fontePrincipal.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
