import type { Metadata } from "next";
import { IndustryPage } from "@/components/industries/IndustryPage";
import { seguridadElectronica as page } from "@/content/industry-pages/seguridad-electronica";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function SeguridadElectronicaPage() {
  return <IndustryPage page={page} />;
}
