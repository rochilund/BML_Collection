"use server";

import { createAnonClient } from "@/lib/supabase/anon";
import { applicationSchema, type ApplicationInput } from "@/lib/forms/application";

export type ApplicationResult =
  | { ok: true }
  | { ok: false; fieldErrors?: Record<string, string> };

/**
 * Guarda la postulación en la tabla `applications` de Supabase.
 * El CV ya lo subió el navegador a Storage; acá se guarda solo su ruta.
 */
export async function submitApplication(input: ApplicationInput): Promise<ApplicationResult> {
  const parsed = applicationSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { ok: false, fieldErrors };
  }

  const { name, email, phone, linkedin, message, cvPath } = parsed.data;
  try {
    const supabase = createAnonClient();
    const { error } = await supabase.from("applications").insert({
      name,
      email,
      phone,
      linkedin: linkedin || null,
      message: message || null,
      cv_path: cvPath,
      consent: true,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("Error al guardar la postulación:", err instanceof Error ? err.message : err);
    return { ok: false };
  }
  return { ok: true };
}
