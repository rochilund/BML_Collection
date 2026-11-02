"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { usePathname } from "next/navigation";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import { submitQuote } from "@/app/actions/quote";
import { INDUSTRIES, type FormState } from "@/lib/forms/quote";
import { site } from "@/content/site";
import { SelectField, TextAreaField, TextField } from "./Field";

const initialState: FormState = { status: "idle" };

export function QuoteForm() {
  const [state, formAction, pending] = useActionState(submitQuote, initialState);
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId().replace(/:/g, "");
  const errors = state.fieldErrors ?? {};
  const v = state.values ?? {};

  // Lleva el foco al primer campo con error, para que se entienda qué corregir
  useEffect(() => {
    if (state.fieldErrors) formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CircleCheck size={40} strokeWidth={1.5} className="text-red" aria-hidden="true" />
        {/* TEXTO NUEVO */}
        <p className="font-headline text-2xl font-medium">¡Gracias por escribirnos!</p>
        {/* TEXTO NUEVO */}
        <p className="text-grafito-soft">Recibimos tu consulta y nos vamos a contactar a la brevedad.</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      // Al volver con errores, el formulario se vuelve a armar con lo que la persona ya había escrito
      key={state.values ? JSON.stringify(state.values) : "inicial"}
      action={formAction}
      noValidate
      className="grid gap-5 sm:grid-cols-2"
    >
      <input type="hidden" name="page" value={pathname} />
      {/* Campo trampa contra robots: oculto para las personas */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`website-${uid}`}>Sitio web</label>
        <input id={`website-${uid}`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <TextField name="name" label="Nombre" required autoComplete="name" defaultValue={v.name} error={errors.name} />
      <TextField name="company" label="Empresa" required autoComplete="organization" defaultValue={v.company} error={errors.company} />
      <TextField name="position" label="Cargo" autoComplete="organization-title" defaultValue={v.position} error={errors.position} />
      <TextField name="email" label="Email" type="email" required autoComplete="email" defaultValue={v.email} error={errors.email} />
      <TextField name="phone" label="Teléfono" type="tel" autoComplete="tel" defaultValue={v.phone} error={errors.phone} />
      <SelectField
        name="industry"
        label="Industria"
        required
        options={INDUSTRIES}
        // TEXTO NUEVO
        placeholder="Seleccioná una opción"
        defaultValue={v.industry ?? ""}
        error={errors.industry}
      />
      <div className="sm:col-span-2">
        <TextAreaField name="message" label="Mensaje" required defaultValue={v.message} error={errors.message} />
      </div>

      {state.status === "error" && (
        <p role="alert" className="rounded-xl bg-light-grey p-4 text-sm text-red sm:col-span-2">
          {/* TEXTO NUEVO */}
          No pudimos enviar tu consulta. Probá de nuevo en unos minutos o escribinos a{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline">
            {site.email}
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-grafito-soft">
          {/* TEXTO NUEVO */}
          <span className="text-red">*</span> Campos obligatorios
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-red px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-grafito disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            <>
              <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
              {/* TEXTO NUEVO */}
              Enviando…
            </>
          ) : (
            <>
              {/* TEXTO NUEVO */}
              Enviar consulta
              <Send size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
