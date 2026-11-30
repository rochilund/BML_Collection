import type { Metadata } from "next";
import { IndustryPage } from "@/components/industries/IndustryPage";
import { telecomunicaciones as page } from "@/content/industry-pages/telecomunicaciones";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function TelecomunicacionesPage() {
  return <IndustryPage page={page} />;
}
