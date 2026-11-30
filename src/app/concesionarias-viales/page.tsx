import type { Metadata } from "next";
import { IndustryPage } from "@/components/industries/IndustryPage";
import { concesionariasViales as page } from "@/content/industry-pages/concesionarias-viales";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function ConcesionariasVialesPage() {
  return <IndustryPage page={page} />;
}
