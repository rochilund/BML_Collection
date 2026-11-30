import type { Metadata } from "next";
import { IndustryPage } from "@/components/industries/IndustryPage";
import { bancaYFintech as page } from "@/content/industry-pages/banca-y-fintech";

export const metadata: Metadata = {
  // Title completo (ver la regla en src/app/layout.tsx)
  title: page.metaTitle,
  description: page.metaDescription,
};

export default function BancaYFintechPage() {
  return <IndustryPage page={page} />;
}
