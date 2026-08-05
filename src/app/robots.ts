import type { MetadataRoute } from "next";
import { documentos } from "@/content/documentos";
import { site, indexavel, configurado } from "@/content/site";

/**
 * Enquanto a indexação não for ligada explicitamente, o site inteiro fica
 * fechado. Ligar só quando o DNS estiver no ar com certificado válido E os
 * documentos tiverem saído do estado de minuta.
 *
 * Mesmo depois de liberado, as minutas continuam bloqueadas uma a uma: o
 * `robots.txt` repete o que a `metadata` de cada página já declara, porque as
 * duas coisas falham de formas diferentes e uma cobre a outra.
 */
export default function robots(): MetadataRoute.Robots {
  if (!indexavel) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  const minutas = documentos
    .filter((d) => d.status === "minuta")
    .map((d) => `/${d.slug}`);

  return {
    rules: { userAgent: "*", allow: "/", disallow: minutas },
    ...(configurado(site.dominio)
      ? { sitemap: `${site.dominio.replace(/\/$/, "")}/sitemap.xml` }
      : {}),
  };
}
