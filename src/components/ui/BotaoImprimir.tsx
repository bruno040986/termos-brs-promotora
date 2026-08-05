"use client";

import { Printer } from "lucide-react";

/**
 * Só existe com JavaScript — e é por isso que ele mesmo se esconde quando não
 * há. Um botão "Imprimir" inerte é pior do que botão nenhum; quem quer o PDF
 * usa Ctrl+P de qualquer forma.
 */
export function BotaoImprimir() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="nao-imprimir inline-flex items-center gap-2 rounded border border-linha px-3 py-1.5 text-corpo-sm text-tinta-media transition-colors hover:border-link hover:text-link"
    >
      <Printer size={15} aria-hidden />
      Imprimir ou salvar em PDF
    </button>
  );
}
