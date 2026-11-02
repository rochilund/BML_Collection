import { z } from "zod";

export const CV_MAX_BYTES = 5 * 1024 * 1024; // 5 MB
export const CV_BUCKET = "cvs";

// TEXTO NUEVO: mensajes de validación
export const applicationSchema = z.object({
  name: z.string().trim().min(2, "Ingresá tu nombre.").max(120),
  email: z.string().trim().email("Ingresá un email válido.").max(200),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+()\-\s]{6,40}$/, "Ingresá un teléfono válido."),
  linkedin: z
    .string()
    .trim()
    .max(300)
    .refine((v) => v === "" || /^(https?:\/\/)?([\w-]+\.)?linkedin\.com\/.+/i.test(v), "Ingresá la URL de tu perfil de LinkedIn.")
    .optional()
    .default(""),
  message: z.string().trim().max(3000).optional().default(""),
  consent: z.literal(true, { errorMap: () => ({ message: "Necesitamos tu consentimiento para evaluar tu postulación." }) }),
  // Ruta del CV ya subido a Supabase Storage (la genera el formulario)
  cvPath: z.string().regex(/^[0-9a-f-]{36}\.pdf$/, "Adjuntá tu CV en PDF."),
});

/** Lo que manda el formulario; el servidor lo vuelve a validar con applicationSchema. */
export type ApplicationInput = Omit<z.input<typeof applicationSchema>, "consent"> & { consent: boolean };

/** Revisa el archivo antes de subirlo. Devuelve el mensaje de error o null si está bien. */
export function validateCv(file: File | null | undefined): string | null {
  // TEXTO NUEVO: mensajes de validación del CV
  if (!file || file.size === 0) return "Adjuntá tu CV en PDF.";
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) return "El CV tiene que ser un archivo PDF.";
  if (file.size > CV_MAX_BYTES) return "El CV no puede pesar más de 5 MB.";
  return null;
}
