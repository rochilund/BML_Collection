"use server";

import { createAnonClient } from "@/lib/supabase/anon";
import { quoteSchema, type FormState } from "@/lib/forms/quote";

/** Recibe el formulario de cotización, lo valida y lo guarda en la tabla `quotes` de Supabase. */
export async function submitQuote(_prev: FormState, formData: FormData): Promise<FormState> {
  // Campo trampa: las personas no lo ven; si viene completo, es un robot.
  if (formData.get("website")) return { status: "success" };

  const values = Object.fromEntries(
    ["name", "company", "position", "email", "phone", "industry", "message"].map((k) => [k, String(formData.get(k) ?? "")]),
  );

  const parsed = quoteSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { status: "idle", fieldErrors, values };
  }

  try {
    const supabase = createAnonClient();
    const { error } = await supabase.from("quotes").insert({
      ...parsed.data,
      page: String(formData.get("page") ?? "").slice(0, 200),
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("Error al guardar la cotización:", err instanceof Error ? err.message : err);
    return { status: "error", values };
  }
  return { status: "success" };
}
