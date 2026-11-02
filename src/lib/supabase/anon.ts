import { createClient } from "@supabase/supabase-js";

/**
 * Cliente de Supabase con la clave pública (anon), para guardar formularios.
 * Las reglas de seguridad (RLS) de supabase/schema.sql solo le permiten INSERTAR,
 * nunca leer: los datos se consultan desde el panel de Supabase.
 */
export function createAnonClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false },
    // Si Supabase no responde en 10 segundos, se corta y el formulario muestra el mensaje de error
    global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(10_000) }) },
  });
}
