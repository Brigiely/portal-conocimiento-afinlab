import { useId, useRef, useState } from "react";
import { actoresDemo, sesionesComunidadDemo, talleresComunidadDemo } from "../../data/comunidad";
import type { AutorComunidad, HiloComunidad, PublicacionComunidad } from "../../types/comunidad";
import FormularioPublicacion from "./FormularioPublicacion";
import { botonEliminar, botonEliminarDiscreto, botonSecundario, dialogo, mensajeExito } from "./estilos";

const formatoFecha = new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeZone: "America/Bogota" });
const autores = Object.values(actoresDemo);

function Mensaje({ publicacion }: { publicacion: PublicacionComunidad }) {
  const autor = autores.find(({ id }) => id === publicacion.autor_id);
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <strong>{autor?.nombre ?? "Participante"}</strong>
        {autor && (
          <span className={`rounded-full px-2 py-1 text-xs font-semibold ${autor.rol === "instructor" ? "bg-[#e7ffaf] text-[#30440d]" : "bg-[#edf0ea] text-[#405049]"}`}>
            {autor.rol === "instructor" ? "Instructor" : "Alumno"}
          </span>
        )}
        <time dateTime={publicacion.creado_en} className="text-xs text-[#52635a]">
          {formatoFecha.format(new Date(publicacion.creado_en))}
        </time>
      </div>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed [overflow-wrap:anywhere]">{publicacion.contenido}</p>
      {publicacion.enlace_adjunto && (
        <a
          className="mt-2 inline-block text-sm font-semibold text-[#1c5944] underline underline-offset-2"
          href={publicacion.enlace_adjunto}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir recurso (nueva pestaña)
        </a>
      )}
    </>
  );
}

export default function Hilo({ hilo, autor, onEliminar }: {
  hilo: HiloComunidad;
  autor: AutorComunidad;
  onEliminar: (id: string) => boolean;
}) {
  const { publicacion, respuestas } = hilo;
  const [respondiendo, setRespondiendo] = useState(false);
  const [aviso, setAviso] = useState("");
  const [errorEliminacion, setErrorEliminacion] = useState("");
  const confirmacion = useRef<HTMLDialogElement>(null);
  const botonResponder = useRef<HTMLButtonElement>(null);
  const id = useId();
  const taller = talleresComunidadDemo.find((item) => item.id === publicacion.taller_id);
  const sesion = sesionesComunidadDemo.find((item) => item.id === publicacion.sesion_id);
  const esAutor = autor.id === publicacion.autor_id;
  const nombrePublicacion = publicacion.tipo === "pregunta" ? "pregunta" : "aporte";

  function cerrarFormulario() {
    setRespondiendo(false);
    botonResponder.current?.focus();
  }

  return (
    <article className="min-w-0 rounded-xl border border-[#dfe3dc] bg-white p-4 focus-within:border-[#87968e] motion-safe:transition-colors">
      <header className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0 pt-0.5">
          <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${publicacion.tipo === "pregunta" ? "bg-[#eaf1e3] text-[#34533b]" : "bg-[#edf4e0] text-[#425820]"}`}>
            {publicacion.tipo === "pregunta" ? "Pregunta" : "Aporte"}
          </span>
          <p className="mt-1 text-xs text-[#44584d] [overflow-wrap:anywhere]">
            {taller?.titulo ?? "Comunidad general"}
            {sesion && ` · ${sesion.titulo}`}
          </p>
        </div>
        {esAutor && (
          <button
            type="button"
            className={`${botonEliminarDiscreto} shrink-0`}
            aria-label={`Eliminar ${nombrePublicacion}`}
            aria-haspopup="dialog"
            onClick={() => { setErrorEliminacion(""); confirmacion.current?.showModal(); }}
          >
            Eliminar
          </button>
        )}
      </header>
      <Mensaje publicacion={publicacion} />
      {esAutor && (
        <dialog ref={confirmacion} aria-labelledby={`${id}-titulo`} aria-describedby={`${id}-descripcion`} className={`${dialogo} max-w-sm`}>
          <h2 id={`${id}-titulo`} className="mb-2 text-base font-bold text-[#8c3027]">¿Eliminar {nombrePublicacion}?</h2>
          <p id={`${id}-descripcion`} className="mb-4 text-sm text-[#52635a]">
            {respuestas.length ? "Se eliminarán la publicación y todas las respuestas de este hilo." : "La publicación se retirará de Comunidad."}
          </p>
          {errorEliminacion && <p role="alert" className="mb-2 text-sm text-[#8c3027]">{errorEliminacion}</p>}
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" className={botonSecundario} onClick={() => confirmacion.current?.close()}>Cancelar</button>
            <button type="button" className={botonEliminar} onClick={() => {
              if (onEliminar(publicacion.id)) confirmacion.current?.close();
              else setErrorEliminacion("No se pudo eliminar la publicación.");
            }}>Confirmar eliminación</button>
          </div>
        </dialog>
      )}
      <details className="mt-4 border-t border-[#dfe3dc] pt-1">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold text-[#17201e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17201e]">
          {respuestas.length === 1 ? "1 respuesta" : `${respuestas.length} respuestas`}
        </summary>
        {respuestas.length > 0 ? (
          <ol className="mb-3 grid gap-2">
            {respuestas.map((respuesta) => (
              <li key={respuesta.id} className="min-w-0 rounded-lg bg-[#f5f6f2] p-3">
                <Mensaje publicacion={respuesta} />
              </li>
            ))}
          </ol>
        ) : <p className="mb-3 text-sm text-[#52635a]">Todavía no hay respuestas en este hilo.</p>}
        <div role="status">{aviso && <p className={`mb-3 ${mensajeExito}`}>{aviso}</p>}</div>
        <button
          ref={botonResponder}
          type="button"
          aria-expanded={respondiendo}
          aria-controls={respondiendo ? id : undefined}
          className={botonSecundario}
          onClick={() => {
            setAviso("");
            setRespondiendo(!respondiendo);
          }}
        >
          {autor.rol === "instructor" ? "Responder como instructor" : "Responder"}
        </button>
        {respondiendo && (
          <div id={id} className="comunidad-entrada mt-3">
            <FormularioPublicacion
              tipo="comentario"
              autor={autor}
              padreId={publicacion.id}
              onCancelar={cerrarFormulario}
              onPublicar={() => { setAviso("Tu respuesta se publicó en el hilo."); cerrarFormulario(); }}
            />
          </div>
        )}
      </details>
    </article>
  );
}
