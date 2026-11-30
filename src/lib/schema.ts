/**
 * Datos estructurados (schema.org) de la empresa.
 * Todos los datos salen del contenido del repo (src/content/site.ts y company.ts): no se escriben a mano acá.
 *
 * Para declarar un servicio o una industria en su página, usar <JsonLd> con un schema de Service
 * cuyo provider sea { "@id": ORGANIZATION_ID }: así apunta a esta organización sin repetir sus datos.
 */

import { memberships } from "@/content/company";
import { site } from "@/content/site";

/** Identificador fijo de la organización, para que otros schemas la referencien. */
export const ORGANIZATION_ID = `${site.url}/#organization`;

/**
 * Schema de un servicio: apunta a la organización por su @id, sin repetir sus datos.
 * Uso en la página: <JsonLd data={serviceSchema({ ... })} />
 */
export function serviceSchema({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: { "@type": "Country", name: "Argentina" },
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo.svg`,
  description: site.description,
  foundingDate: String(site.foundingYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    // Código de país internacional (Argentina)
    addressCountry: "AR",
  },
  email: site.email,
  knowsLanguage: "es-AR",
  areaServed: { "@type": "Country", name: "Argentina" },
  sameAs: [site.linkedin],
  memberOf: memberships.items.map((item) => ({
    "@type": "Organization",
    name: item.name,
    // Nombre completo solo si figura en el contenido, sin el punto final
    ...("fullName" in item ? { alternateName: item.fullName.replace(/\.$/, "") } : {}),
  })),
};
