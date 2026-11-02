import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

const control =
  "mt-2 block w-full rounded-xl border border-grafito/20 bg-white px-4 py-3 text-base text-grafito placeholder:text-grafito-soft/60 transition-colors focus:border-red focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-red aria-[invalid=true]:border-red";

type BaseProps = { name: string; label: string; error?: string; required?: boolean; hint?: string };

/** Identificador único por campo, para que dos formularios en la misma página no se confundan. */
function useFieldId(name: string) {
  return `${name}-${useId().replace(/:/g, "")}`;
}

/** Etiqueta + control + mensaje de error, conectados para lectores de pantalla. */
function FieldShell({ id, label, error, required, hint, children }: Omit<BaseProps, "name"> & { id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-grafito">
        {label}
        {required ? (
          <span className="text-red" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          // TEXTO NUEVO
          <span className="font-normal text-grafito-soft"> (opcional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-grafito-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export function TextField({
  name,
  label,
  error,
  required,
  hint,
  ...props
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useFieldId(name);
  return (
    <FieldShell id={id} label={label} error={error} required={required} hint={hint}>
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={control}
        {...props}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  name,
  label,
  error,
  required,
  hint,
  ...props
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useFieldId(name);
  return (
    <FieldShell id={id} label={label} error={error} required={required} hint={hint}>
      <textarea
        id={id}
        name={name}
        required={required}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${control} resize-y`}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  name,
  label,
  error,
  required,
  hint,
  options,
  placeholder,
  ...props
}: BaseProps & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[]; placeholder: string }) {
  const id = useFieldId(name);
  return (
    <FieldShell id={id} label={label} error={error} required={required} hint={hint}>
      <select
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${control} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='20'%20height='20'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23353333'%20stroke-width='1.5'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[position:right_1rem_center] bg-no-repeat pr-12`}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
