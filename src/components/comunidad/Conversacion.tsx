import { useRef, useState } from "react";
import type { Role } from "../../types";
import { actoresDemo, sesionesComunidadDemo, talleresComunidadDemo } from "../../data/comunidad";
import { obtenerHilos, useComunidad } from "../../hooks/useComunidad";
import type { AmbitoComunidad } from "../../types/comunidad";
import FormularioPublicacion from "./FormularioPublicacion";
import Hilo from "./Hilo";
import { botonPrincipal, botonSecundario, campo, mensajeExito } from "./estilos";

type Props = {
  role: Role;
  sesion?: (typeof sesionesComunidadDemo)[number];
};

function obtenerAmbito(valor: string): AmbitoComunidad {
  if (valor === "general") return { tipo: "general" };
  if (talleresComunidadDemo.some((taller) => taller.id === valor)) return { tipo: "taller", taller_id: valor };
  if (sesionesComunidadDemo.some((sesion) => sesion.id === valor)) return { tipo: "sesion", sesion_id: valor };
  return { tipo: "todos" };
}

export default function Conversacion({ role, sesion }: Props) {
  const { publicaciones, eliminar } = useComunidad();
  const [filtro, setFiltro] = useState("todos");
  const [formulario, setFormulario] = useState<"pregunta" | "aporte" | null>(null);
  const [aviso, setAviso] = useState("");
  const botonPregunta = useRef<HTMLButtonElement>(null);
  const botonAporte = useRef<HTMLButtonElement>(null);
  const contador = useRef<HTMLParagraphElement>(null);
  const autor = actoresDemo[role];
  const ambito: AmbitoComunidad = sesion
    ? { tipo: "sesion", sesion_id: sesion.id }
    : obtenerAmbito(filtro);
  const hilos = obtenerHilos(publicaciones, ambito);

  function cerrarFormulario() {
    const boton = formulario === "pregunta" ? botonPregunta : botonAporte;
    setFormulario(null);
    boton.current?.focus();
  }

  function eliminarPublicacion(id: string) {
    if (!eliminar(id, autor)) return false;
    setAviso("Publicación eliminada.");
    window.requestAnimationFrame(() => contador.current?.focus({ preventScroll: true }));
    return true;
  }

  return (
    <div className="grid min-w-0 gap-4 text-[#17201e]">
      <div className="flex min-w-0 flex-wrap gap-2">
        {role === "student" && (
          <>
            <button ref={botonPregunta} type="button" className={botonPrincipal} aria-expanded={formulario === "pregunta"} onClick={() => {
              setAviso("");
              setFormulario(formulario === "pregunta" ? null : "pregunta");
            }}>Hacer una pregunta</button>
            {!sesion && (
              <button ref={botonAporte} type="button" className={botonSecundario} aria-expanded={formulario === "aporte"} onClick={() => {
                setAviso("");
                setFormulario(formulario === "aporte" ? null : "aporte");
              }}>Crear aporte</button>
            )}
          </>
        )}
      </div>
      <div role="status">{aviso && <p className={mensajeExito}>{aviso}</p>}</div>
      {formulario && (
        <div className="comunidad-entrada min-w-0 rounded-xl border border-[#cbd9cc] bg-[#fbfdf9] p-3 sm:p-4">
          <FormularioPublicacion
            key={formulario}
            tipo={formulario}
            autor={autor}
            contexto={sesion && { taller_id: sesion.taller_id, sesion_id: sesion.id }}
            onCancelar={cerrarFormulario}
            onPublicar={() => {
              setAviso(formulario === "pregunta" ? "Tu pregunta se publicó." : "Tu aporte se publicó.");
              setFiltro("todos");
              cerrarFormulario();
            }}
          />
        </div>
      )}
      {!sesion && (
        <label className="grid min-w-0 gap-1 text-sm font-semibold sm:max-w-sm">
          Filtrar por contexto
          <select className={campo} value={filtro} onChange={(evento) => setFiltro(evento.target.value)}>
            <option value="todos">Todas las publicaciones</option>
            <option value="general">Comunidad general</option>
            <optgroup label="Talleres">
              {talleresComunidadDemo.map((taller) => <option key={taller.id} value={taller.id}>{taller.titulo}</option>)}
            </optgroup>
            <optgroup label="Clases">
              {sesionesComunidadDemo.map((item) => <option key={item.id} value={item.id}>{item.titulo}</option>)}
            </optgroup>
          </select>
        </label>
      )}
      <p ref={contador} tabIndex={-1} aria-live="polite" className="text-sm font-semibold text-[#52635a]">
        {hilos.length === 1 ? "1 publicación" : `${hilos.length} publicaciones`}
      </p>
      {hilos.length ? (
        <ul className="grid min-w-0 gap-3">
          {hilos.map((hilo) => (
            <li key={hilo.publicacion.id} className="min-w-0">
              <Hilo hilo={hilo} autor={autor} onEliminar={eliminarPublicacion} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-[#aab8ae] p-4 text-sm text-[#52635a]">
          {sesion
            ? "Todavía no hay publicaciones en esta clase. Las preguntas y respuestas aparecerán aquí."
            : "Todavía no hay publicaciones en este contexto. Selecciona otro filtro para ver más hilos."}
        </p>
      )}
    </div>
  );
}
