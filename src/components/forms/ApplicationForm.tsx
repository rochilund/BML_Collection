"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CircleCheck, FileText, LoaderCircle, Send } from "lucide-react";
import { submitApplication } from "@/app/actions/application";
import { applicationSchema, CV_BUCKET, validateCv } from "@/lib/forms/application";
import { createClient } from "@/lib/supabase/client";
import { site } from "@/content/site";
import { TextAreaField, TextField } from "./Field";

type Status = "idle" | "sending" | "success" | "error";

export function ApplicationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId().replace(/:/g, "");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fileName, setFileName] = useState("");

  function showErrors(fieldErrors: Record<string, string>) {
    setErrors(fieldErrors);
    // Lleva el foco al primer campo con error
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("website")) return setStatus("success"); // campo trampa contra robots

    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      linkedin: String(data.get("linkedin") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
    };
    const file = data.get("cv") as File | null;

    // 1. Validación en el navegador (la misma que vuelve a hacer el servidor)
    const fieldErrors: Record<string, string> = {};
    const parsed = applicationSchema.omit({ cvPath: true }).safeParse(values);
    if (!parsed.success) for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    const cvError = validateCv(file);
    if (cvError) fieldErrors.cv = cvError;
    if (Object.keys(fieldErrors).length) return showErrors(fieldErrors);

    setErrors({});
    setStatus("sending");
    try {
      // 2. El CV se sube directo a Supabase Storage (carpeta privada "cvs")
      const cvPath = `${crypto.randomUUID()}.pdf`;
      const { error: uploadError } = await createClient()
        .storage.from(CV_BUCKET)
        .upload(cvPath, file!, { contentType: "application/pdf", upsert: false });
      if (uploadError) throw uploadError;

      // 3. Se guardan los datos con la ruta del CV
      const result = await submitApplication({ ...values, cvPath });
      if (result.ok) return setStatus("success");
      if (result.fieldErrors) {
        setStatus("idle");
        return showErrors(result.fieldErrors);
      }
      setStatus("error");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CircleCheck size={40} strokeWidth={1.5} className="text-red" aria-hidden="true" />
        {/* TEXTO NUEVO */}
        <p className="font-headline text-2xl font-medium">¡Gracias por postularte!</p>
        {/* TEXTO NUEVO */}
        <p className="text-grafito-soft">Recibimos tu CV. Si tu perfil se ajusta a una búsqueda, nos vamos a poner en contacto.</p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {/* Campo trampa contra robots: oculto para las personas */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`website-${uid}`}>Sitio web</label>
        <input id={`website-${uid}`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <TextField name="name" label="Nombre" required autoComplete="name" error={errors.name} />
      <TextField name="email" label="Email" type="email" required autoComplete="email" error={errors.email} />
      <TextField name="phone" label="Teléfono" type="tel" required autoComplete="tel" error={errors.phone} />
      <TextField
        name="linkedin"
        label="LinkedIn"
        type="url"
        inputMode="url"
        placeholder="linkedin.com/in/tu-perfil"
        error={errors.linkedin}
      />
      <div className="sm:col-span-2">
        <TextAreaField name="message" label="Mensaje" error={errors.message} />
      </div>

      {/* CV */}
      <div className="sm:col-span-2">
        <label htmlFor={`cv-${uid}`} className="text-sm font-semibold text-grafito">
          CV <span className="font-normal text-grafito-soft">(PDF, máx. 5 MB)</span>
          <span className="text-red" aria-hidden="true">
            {" "}
            *
          </span>
        </label>
        <div
          className={`relative mt-2 flex items-center gap-4 rounded-xl border border-dashed bg-white px-4 py-4 transition-colors focus-within:border-red ${
            errors.cv ? "border-red" : "border-grafito/30"
          }`}
        >
          <FileText size={28} strokeWidth={1.5} className="shrink-0 text-red" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate text-sm text-grafito-soft">
            {/* TEXTO NUEVO */}
            {fileName || "Elegí un archivo PDF desde tu dispositivo"}
          </span>
          <span className="shrink-0 rounded-full border border-grafito/25 px-4 py-2 text-sm font-semibold">
            {/* TEXTO NUEVO */}
            {fileName ? "Cambiar" : "Adjuntar"}
          </span>
          <input
            id={`cv-${uid}`}
            name="cv"
            type="file"
            accept="application/pdf,.pdf"
            required
            aria-invalid={errors.cv ? true : undefined}
            aria-describedby={errors.cv ? `cv-error-${uid}` : undefined}
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
        </div>
        {errors.cv && (
          <p id={`cv-error-${uid}`} className="mt-1.5 text-sm text-red">
            {errors.cv}
          </p>
        )}
      </div>

      {/* Consentimiento Ley 25.326 */}
      <div className="sm:col-span-2">
        <label htmlFor={`consent-${uid}`} className="flex items-start gap-3 text-sm text-grafito-soft">
          <input
            id={`consent-${uid}`}
            name="consent"
            type="checkbox"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `consent-error-${uid}` : undefined}
            className="mt-0.5 size-5 shrink-0 accent-red"
          />
          <span>
            {/* TEXTO NUEVO (revisar con asesoría legal) */}
            Acepto que {site.name} trate mis datos personales con el fin de evaluar mi postulación, de acuerdo con la Ley
            25.326 de Protección de Datos Personales.
            <span className="text-red" aria-hidden="true">
              {" "}
              *
            </span>
          </span>
        </label>
        {errors.consent && (
          <p id={`consent-error-${uid}`} className="mt-1.5 text-sm text-red">
            {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl bg-light-grey p-4 text-sm text-red sm:col-span-2">
          {/* TEXTO NUEVO */}
          No pudimos enviar tu postulación. Probá de nuevo en unos minutos.
        </p>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-grafito-soft">
          {/* TEXTO NUEVO */}
          <span className="text-red">*</span> Campos obligatorios
        </p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-red px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-grafito disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? (
            <>
              <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
              {/* TEXTO NUEVO */}
              Enviando…
            </>
          ) : (
            <>
              {/* TEXTO NUEVO */}
              Enviar postulación
              <Send size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
