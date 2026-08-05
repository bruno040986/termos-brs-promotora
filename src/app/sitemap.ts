import type { MetadataRoute } from "next";
import { documentos, ultimaAtualizacao } from "@/content/documentos";
import { site, configurado } from "@/content/site";

/**
 * Só documentos VIGENTES entram no sitemap.
 *
 * Minuta não vai para o Google. Um texto jurídico não aprovado indexado como
 * se fosse a política da empresa é pior do que não ter página nenhuma — e o
 * sitemap é justamente o convite explícito para o rastreador.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!configurado(site.dominio)) return [];
  const base = site.dominio.replace(/\/$/, "");

  const vigentes = documentos.filter((d) => d.status === "vigente");

  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    {
      url: `${base}/atualizacoes`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...vigentes.map((doc) => ({
      url: `${base}/${doc.slug}`,
      lastModified: ultimaAtualizacao(doc) ?? undefined,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
