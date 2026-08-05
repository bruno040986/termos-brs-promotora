import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { Documento } from "@/content/documentos";
import { dataLonga } from "@/lib/formato";

/**
 * Identifica em que pé está o documento que a pessoa acabou de abrir.
 *
 * Um documento em minuta precisa dizer isso antes da primeira linha do texto.
 * Alguém que imprime uma política e arquiva como se estivesse em vigor cria um
 * problema real depois — então o aviso de minuta é bloco, não etiqueta, e sai
 * na impressão junto com o texto.
 */
export function SeloStatus({ doc }: { doc: Documento }) {
  if (doc.status === "minuta") {
    return (
      <div className="mt-6 flex gap-3 rounded-lg border border-aviso-linha bg-aviso-fundo p-4">
        <AlertTriangle
          size={18}
          className="mt-0.5 shrink-0 text-aviso"
          aria-hidden
        />
        <div className="text-corpo-sm text-tinta-media">
          <p className="font-semibold text-tinta">
            Minuta — ainda não está em vigor
          </p>
          <p className="mt-1">
            Este texto foi redigido e aguarda revisão jurídica da BRS Promotora.
            Não deve ser citado, impresso ou tratado como documento vigente até
            que esta marcação saia da página.
          </p>
        </div>
      </div>
    );
  }

  return (
    <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-meta text-tinta-fraca">
      <CheckCircle2 size={14} className="text-tinta-fraca" aria-hidden />
      <span>Versão {doc.versao}</span>
      {doc.vigenteDesde && (
        <>
          <span aria-hidden>·</span>
          <span>
            Em vigor desde{" "}
            <time dateTime={doc.vigenteDesde}>
              {dataLonga(doc.vigenteDesde)}
            </time>
          </span>
        </>
      )}
    </p>
  );
}
