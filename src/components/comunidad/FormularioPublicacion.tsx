import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { sesionesComunidadDemo, talleresComunidadDemo } from "../../data/comunidad";
import { MAX_CONTENIDO, MAX_ENLACE, useComunidad } from "../../hooks/useComunidad";
import type { AutorComunidad, ContextoPublicacion, ResultadoPublicacion, TipoPublicacion } from "../../types/comunidad";
import { botonPrincipal, botonSecundario, campo } from "./estilos";

type Props = {
  tipo: TipoPublicacion;
  autor: AutorComunidad;
  contexto?: ContextoPublicacion;
  padreId?: string;
  onPublicar: () => void;
  onCancelar: () => void;
};

const textos = {
  pregunta: { etiqueta: "Escribe tu pregunta", enviar: "Publicar pregunta" },
  aporte: { etiqueta: "Escribe tu aporte", enviar: "Publicar aporte" },
  comentario: { etiqueta: "Escribe tu respuesta", enviar: "Publicar respuesta" },
};

export default function FormularioPublicacion({
  tipo, autor, contexto, padreId, onPublicar, onCancelar,
}: Props) {
  const { publicar } = useComunidad();
  const id = useId();
  const formulario = useRef<HTMLFormElement>(null);
  const mensaje = useRef<HTMLTextAreaElement>(null);
  const [contenido, setContenido] = useState("");
  const [enlace, setEnlace] = useState("");
  const [tallerId, setTallerId] = useState("");
  const [sesionId, setSesionId] = useState("");
  const [error, setError] = useState<Extract<ResultadoPublicacion, { ok: false }> | null>(null);
  const elegirContexto = !contexto && tipo !== "comentario";
  const pregunta = tipo === "pregunta";

  useEffect(() => {
    const elemento = formulario.current;
    mensaje.current?.focus({ preventScroll: true });
    if (!elemento || elemento.closest("dialog")) return;
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    elemento.scrollIntoView({ behavior: reducirMovimiento ? "instant" : "smooth", block: "start" });
  }, []);

  useEffect(() => {
    if (error) formulario.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [error]);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const resultado = publicar({
      tipo,
      contenido,
      enlace_adjunto: tipo === "comentario" ? undefined : enlace,
      padre_id: padreId,
      taller_id: contexto?.taller_id ?? (tallerId || undefined),
      sesion_id: contexto?.sesion_id ?? (sesionId || undefined),
    }, autor);

    if (!resultado.ok) {
      setError(resultado);
      return;
    }
    onPublicar();
  }

  return (
    <form ref={formulario} onSubmit={enviar} noValidate className="grid min-w-0 scroll-mt-24 gap-3">
      {elegirContexto && (
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <label className="grid min-w-0 gap-1 text-sm font-medium">
            Taller{pregunta ? "" : " (opcional)"}
            <select
              className={campo}
              value={tallerId}
              required={pregunta}
              aria-invalid={error?.campo === "contexto" && !tallerId}
              aria-describedby={error?.campo === "contexto" ? `${id}-error` : undefined}
              onChange={(evento) => {
                setTallerId(evento.target.value);
                setSesionId("");
                setError(null);
              }}
            >
              <option value="">{pregunta ? "Selecciona un taller" : "Comunidad general"}</option>
              {talleresComunidadDemo.map((taller) => (
                <option key={taller.id} value={taller.id}>{taller.titulo}</option>
              ))}
            </select>
          </label>
          {tallerId && (
            <label className="grid min-w-0 gap-1 text-sm font-medium">
              Clase{pregunta ? "" : " (opcional)"}
              <select
                className={campo}
                value={sesionId}
                required={pregunta}
                aria-invalid={error?.campo === "contexto"}
                aria-describedby={error?.campo === "contexto" ? `${id}-error` : undefined}
                onChange={(evento) => { setSesionId(evento.target.value); setError(null); }}
              >
                <option value="">{pregunta ? "Selecciona una clase" : "Todo el taller"}</option>
                {sesionesComunidadDemo.filter((sesion) => sesion.taller_id === tallerId).map((sesion) => (
                  <option key={sesion.id} value={sesion.id}>{sesion.titulo}</option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}
      <label className="grid gap-1 text-sm font-medium">
        {textos[tipo].etiqueta}
        <textarea
          ref={mensaje}
          className={`${campo} resize-y`}
          rows={tipo === "comentario" ? 3 : 4}
          required
          maxLength={MAX_CONTENIDO}
          value={contenido}
          aria-invalid={error?.campo === "contenido"}
          aria-describedby={error?.campo === "contenido" ? `${id}-error` : undefined}
          onChange={(evento) => { setContenido(evento.target.value); setError(null); }}
        />
      </label>
      <p className="text-right text-xs tabular-nums text-[#52635a]">{contenido.length} de {MAX_CONTENIDO} caracteres</p>
      {tipo !== "comentario" && (
        <label className="grid gap-1 text-sm font-medium">
          Enlace al recurso (opcional)
          <input
            className={campo}
            type="url"
            placeholder="https://"
            maxLength={MAX_ENLACE}
            value={enlace}
            aria-invalid={error?.campo === "enlace_adjunto"}
            aria-describedby={error?.campo === "enlace_adjunto" ? `${id}-error` : undefined}
            onChange={(evento) => { setEnlace(evento.target.value); setError(null); }}
          />
        </label>
      )}
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-[#a12821]">{error.mensaje}</p>}
      <div className="flex min-w-0 flex-wrap gap-2">
        <button type="submit" className={botonPrincipal}>{textos[tipo].enviar}</button>
        <button type="button" className={botonSecundario} onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  );
}
