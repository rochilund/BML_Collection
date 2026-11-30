/**
 * Vector 48 de la diseñadora (Misceláneas & Shapes) en vertical: línea rojo → naranja con un punto en cada punta.
 * Se dibuja con CSS para que se estire a la altura del texto que acompaña sin deformarse.
 */
export function VerticalAccentLine() {
  return (
    <span aria-hidden="true" className="relative flex w-2.5 shrink-0 justify-center py-1">
      <span className="absolute top-0 size-2.5 rounded-full bg-red" />
      <span className="h-full w-0.5 rounded-full bg-linear-to-b from-red to-orange" />
      <span className="absolute bottom-0 size-2.5 rounded-full bg-orange" />
    </span>
  );
}
