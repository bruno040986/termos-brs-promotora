import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="container-central py-24">
      <div className="max-w-leitura">
        <p className="text-rotulo uppercase text-tinta-fraca">Erro 404</p>
        <h1 className="mt-2 text-titulo-doc text-tinta">
          Este documento não existe nesta central
        </h1>
        <p className="mt-4 text-corpo text-tinta-media">
          O endereço pode ter sido digitado errado, ou o documento pode ter
          mudado de nome. A lista completa está na página inicial — todos os
          documentos publicados aparecem lá.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block text-corpo text-link underline decoration-link/35 underline-offset-2 transition-colors hover:text-link-hover hover:decoration-current"
        >
          Ver todos os documentos
        </Link>
      </div>
    </div>
  );
}
