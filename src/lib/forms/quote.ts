import { z } from "zod";

// Mismas industrias y mismo orden que el menú y las páginas de industria.
// Si se cambian, actualizar también la regla de la columna `industry` en supabase/schema.sql.
export const INDUSTRIES = [
  "Energía y Servicios Públicos",
  "Concesionarias Viales",
  "Telecomunicaciones",
  "Banca y Fintech",
  "Seguridad Electrónica",
  "Otra",
] as const;

// TEXTO NUEVO: mensajes de validación
export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Ingresá tu nombre.").max(120),
  company: z.string().trim().min(2, "Ingresá el nombre de tu empresa.").max(160),
  position: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email("Ingresá un email válido.").max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((v) => v === "" || /^[0-9+()\-\s]{6,}$/.test(v), "Ingresá un teléfono válido.")
    .optional()
    .default(""),
  industry: z.enum(INDUSTRIES, { errorMap: () => ({ message: "Elegí una industria." }) }),
  message: z.string().trim().min(10, "Contanos un poco más (mínimo 10 caracteres).").max(3000),
});

export type QuoteField = keyof z.infer<typeof quoteSchema>;

export type FormState = {
  status: "idle" | "success" | "error";
  fieldErrors?: Partial<Record<string, string>>;
  values?: Record<string, string>;
};
