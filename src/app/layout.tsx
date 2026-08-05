import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { site, indexavel, configurado } from "@/content/site";
import { Cabecalho } from "@/components/layout/Cabecalho";
import { Rodape } from "@/components/layout/Rodape";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  ...(configurado(site.dominio) ? { metadataBase: new URL(site.dominio) } : {}),
  title: {
    default: site.seo.titulo,
    // O título da aba identifica o documento antes da marca: quem abre cinco
    // políticas em cinco abas precisa distinguir uma da outra pelo começo.
    template: `%s | ${site.nome} — ${site.organizacao}`,
  },
  description: site.seo.descricao,
  applicationName: site.nome,
  robots: indexavel
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: `${site.nome} — ${site.organizacao}`,
    title: site.seo.titulo,
    description: site.seo.descricao,
    ...(configurado(site.dominio) ? { url: site.dominio } : {}),
  },
  icons: { icon: "/brand/brs-simbolo.png", apple: "/brand/brs-simbolo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-superficie">
        <a
          href="#conteudo"
          className="nao-imprimir sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-superficie focus:px-4 focus:py-2 focus:shadow-flutuante"
        >
          Pular para o conteúdo
        </a>
        <Cabecalho />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Rodape />
      </body>
    </html>
  );
}
