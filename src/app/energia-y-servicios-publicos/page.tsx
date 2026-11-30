import type { Metadata } from "next";
import { IndustryPage } from "@/components/industries/IndustryPage";
import { energiaYServiciosPublicos as page } from "@/content/industry-pages/energia-y-servicios-publicos";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function EnergiaYServiciosPublicosPage() {
  return <IndustryPage page={page} />;
}
