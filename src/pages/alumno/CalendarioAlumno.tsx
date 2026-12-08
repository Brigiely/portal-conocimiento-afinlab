
import { useState, useEffect, useRef } from "react";
import type { FormEvent } from "react";

import { Icon } from "../../components/Icon";
import type { PageProps } from "../../types";

import {
  MESES,
  mismaFecha,
  generarDiasMes,
  cambiarMes,
  formatearFecha,
  obtenerPeriodo,
} from "../../utils/calendario";

import type {
  VistaCalendario,
} from "../../utils/calendario";

import {
  sesionesDemo,
  fechaClave,
} from "../../data/sesiones";

import type {
  Sesion,
  SolicitudTutoria,
} from "../../data/sesiones";

const VISTAS: {
  valor: VistaCalendario;
  texto: string;
}[] = [
  { valor: "dia", texto: "Día" },
  { valor: "semana", texto: "Semana" },
  { valor: "mes", texto: "Mes" },
];

const TIPOS = {
  clase: {
    texto: "CLASE",
    estado: "upcoming",
    linea: "",
  },
  taller: {
    texto: "TALLER",
    estado: "workshop",
    linea: "purple-line",
  },
  tutoria: {
    texto: "TUTORÍA",
    estado: "pending",
    linea: "orange-line",
  },
  comunidad: {
    texto: "COMUNIDAD",
    estado: "community",
    linea: "green-line",
  },
};

function fechaDesdeClave(fecha: string): Date {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  return new Date(anio, mes - 1, dia);
}

function enlaceMeetValido(enlace?: string): boolean {
  if (!enlace) return false;

  try {
    const url = new URL(enlace);

    return (
      url.protocol === "https:" &&
      url.hostname === "meet.google.com" &&
      /^\/[a-z]{3}-[a-z]{4}-[a-z]{3}\/?$/.test(
        url.pathname
      )
    );
  } catch {
    return false;
  }
}

const CLAVE_ASISTENCIAS =
  `afinlab-demo-asistencias-${fechaClave(new Date())}`;

function cargarConfirmaciones(): string[] {
  try {
    const datos = localStorage.getItem(CLAVE_ASISTENCIAS);

    if (!datos) return [];

    const resultado = JSON.parse(datos);

    return Array.isArray(resultado)
      ? resultado.filter(
          item => typeof item === "string"
        )
      : [];
  } catch {
    return [];
  }
}
// Tarjeta reutilizable para mostrar una sesión.
function TarjetaSesion({
  sesion,
  confirmada,
  onConfirmar,
}: {
  sesion: Sesion;
  confirmada: boolean;
  onConfirmar: () => void;
}) {
  const tipo = TIPOS[sesion.tipo];

  const finalizada =
    new Date(`${sesion.fecha}T${sesion.horaFin}`)
      .getTime() < Date.now();

  return (
    <article className="session-card">

      <div className="session-time">
        <strong>{sesion.horaInicio}</strong>
        <span>{sesion.horaFin}</span>
      </div>

      <div
        className={`session-line ${tipo.linea}`}
      />

      <div className="session-info min-w-0">

        <div className="session-tags flex-wrap">
          <span className={`status ${tipo.estado}`}>
            {tipo.texto}
          </span>

          <span>
            {sesion.modalidad === "virtual"
              ? "VIRTUAL"
              : "PRESENCIAL"}
          </span>

          {finalizada && <span>FINALIZADA</span>}
        </div>

        <h3>{sesion.titulo}</h3>

        <p>
          {sesion.instructor} · {sesion.taller}
        </p>

        {sesion.ubicacion && (
          <p>{sesion.ubicacion}</p>
        )}

        <div className="session-buttons flex-wrap">

          {sesion.modalidad === "virtual" && (
            enlaceMeetValido(sesion.enlaceMeet)
              ? (
                <a
                  className="meet-button"
                  href={sesion.enlaceMeet}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="play" size={14} />
                  Entrar por Google Meet
                </a>
              )
              : (
                <button
                  type="button"
                  className="meet-button"
                  disabled
                  title="El instructor aún no ha asignado un enlace"
                >
                  <Icon name="play" size={14} />
                  Meet no disponible
                </button>
              )
          )}

          <button
            type="button"
            className="outline-button"
            disabled={finalizada}
            aria-pressed={confirmada}
            onClick={onConfirmar}
          >
            {confirmada
              ? "✓ Asistencia confirmada"
              : "Confirmar asistencia"}
          </button>

        </div>

      </div>
    </article>
  );
}

export default function CalendarioAlumno({
  connected,
  toggleConnection,
}: PageProps) {
  const hoy = new Date();

  const [fechaSeleccionada, setFechaSeleccionada] =
    useState(() => new Date());

  const [mesVisible, setMesVisible] = useState(
    () => new Date(
      hoy.getFullYear(),
      hoy.getMonth(),
      1
    )
  );

  const [vista, setVista] =
    useState<VistaCalendario>("dia");

 const [confirmaciones, setConfirmaciones] =
  useState<string[]>(cargarConfirmaciones);

useEffect(() => {
  function sincronizar(evento: StorageEvent) {
    if (
      evento.key === CLAVE_ASISTENCIAS ||
      evento.key === null
    ) {
      setConfirmaciones(cargarConfirmaciones());
    }
  }

  window.addEventListener("storage", sincronizar);

  return () => {
    window.removeEventListener("storage", sincronizar);
  };
}, []);

  const [solicitudes, setSolicitudes] =
    useState<SolicitudTutoria[]>([]);

  const [mostrarTutoria, setMostrarTutoria] =
    useState(false);

  const formularioTutoriaRef =
  useRef<HTMLElement>(null);
  const solicitudesRef =
  useRef<HTMLElement>(null);

useEffect(() => {
  if (solicitudes.length > 0) {
    solicitudesRef.current?.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  }
}, [solicitudes.length]);

  function irAlFormulario() {
    formularioTutoriaRef.current?.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  }

  useEffect(() => {
    if (mostrarTutoria) {
      irAlFormulario();
    }
  }, [mostrarTutoria]);

  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  const [tema, setTema] = useState("");
  const [fechaTutoria, setFechaTutoria] =
    useState(fechaClave(hoy));

  const [horaTutoria, setHoraTutoria] =
    useState("10:00");

  const [mensaje, setMensaje] = useState("");

  const dias = generarDiasMes(
    mesVisible.getFullYear(),
    mesVisible.getMonth()
  );

  const periodo = obtenerPeriodo(
    fechaSeleccionada,
    vista
  );

  const inicio = fechaClave(periodo.inicio);
  const fin = fechaClave(periodo.fin);

  const sesionesVisibles = sesionesDemo
    .filter(
      sesion =>
        sesion.fecha >= inicio &&
        sesion.fecha <= fin
    )
    .sort(
      (a, b) =>
        `${a.fecha}T${a.horaInicio}`.localeCompare(
          `${b.fecha}T${b.horaInicio}`
        )
    );

  const fechasConEventos = new Set(
    sesionesDemo.map(sesion => sesion.fecha)
  );

  const fechasVisibles = [
    ...new Set(
      sesionesVisibles.map(sesion => sesion.fecha)
    ),
  ];

  function seleccionarFecha(fecha: Date) {
    setFechaSeleccionada(fecha);

    setMesVisible(
      new Date(
        fecha.getFullYear(),
        fecha.getMonth(),
        1
      )
    );
  }

  function confirmarAsistencia(id: string) {
  const confirmada = confirmaciones.includes(id);

  const nuevasConfirmaciones = confirmada
    ? confirmaciones.filter(item => item !== id)
    : [...confirmaciones, id];

  setConfirmaciones(nuevasConfirmaciones);

  try {
    localStorage.setItem(
      CLAVE_ASISTENCIAS,
      JSON.stringify(nuevasConfirmaciones)
    );

    setAviso(
      confirmada
        ? "Confirmación de asistencia cancelada."
        : "Asistencia confirmada correctamente."
    );
  } catch {
    setAviso(
      "Registro actualizado temporalmente. " +
      "No se pudo guardar en el navegador."
    );
  }
}

  function abrirTutoria() {
  if (mostrarTutoria) {
    irAlFormulario();
    return;
  }

  setFechaTutoria(
    fechaClave(fechaSeleccionada) >=
      fechaClave(new Date())
      ? fechaClave(fechaSeleccionada)
      : fechaClave(new Date())
  );

  setError("");
  setMostrarTutoria(true);
}

  
function solicitarTutoria(evento: FormEvent) {
  evento.preventDefault();
  setError("");

  if (!tema.trim() || !mensaje.trim()) {
    setError("Completa el tema y el mensaje.");
    return;
  }

  if (!fechaTutoria || !horaTutoria) {
    setError("Selecciona una fecha y una hora.");
    return;
  }

  const fechaSolicitada = new Date(
    `${fechaTutoria}T${horaTutoria}`
  );

  if (
    !Number.isFinite(fechaSolicitada.getTime()) ||
    fechaSolicitada.getTime() <= Date.now()
  ) {
    setError("Selecciona una fecha y hora futura.");
    return;
  }

  const nueva: SolicitudTutoria = {
    id: globalThis.crypto?.randomUUID?.()
      ?? `demo-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    tema: tema.trim(),
    fecha: fechaTutoria,
    hora: horaTutoria,
    mensaje: mensaje.trim(),
    estado: "pendiente",
  };

  setSolicitudes(actual => [...actual, nueva]);

  setTema("");
  setMensaje("");
  setMostrarTutoria(false);

  setAviso(
    "Solicitud de tutoría registrada correctamente en modo demostración."
  );
}

  
  function cancelarTutoria(id: string) {
  setSolicitudes(actual =>
    actual.filter(
      solicitud =>
        solicitud.id !== id ||
        solicitud.estado !== "pendiente"
    )
  );

  setAviso(
    "Solicitud de tutoría cancelada en la demostración."
  );
}

  const tituloAgenda =
    vista === "dia"
      ? (
        mismaFecha(fechaSeleccionada, hoy)
          ? "Hoy, "
          : ""
      ) + formatearFecha(fechaSeleccionada)
      : vista === "mes"
        ? `${MESES[fechaSeleccionada.getMonth()]} ${
            fechaSeleccionada.getFullYear()
          }`
        : `${formatearFecha(periodo.inicio)} — ${
            formatearFecha(periodo.fin)
          }`;

  return (
    <div className="content calendar-page">

      <section className="page-intro calendar-intro">
        <div>
          <span className="date-label">
            AGENDA DEL SEMILLERO
          </span>

          <h1>Calendario <em>& encuentros.</em></h1>

          <p>
            Organiza tus sesiones, tutorías y
            espacios de investigación.
          </p>
        </div>

        <div className="calendar-actions flex-wrap">

          <button
            type="button"
            className="secondary-button"
            onClick={() => seleccionarFecha(new Date())}
          >
            <Icon name="calendar" size={16} />
            Hoy
          </button>

          <button
            type="button"
            className="primary-button"
            onClick={abrirTutoria}
          >
            <Icon name="plus" size={17} />
            Solicitar tutoría
          </button>

        </div>
      </section>

      <p className="text-sm opacity-70 mb-4">
        Modo demostración: sesiones y registros
        provisionales, sin conexión a la base de datos.
      </p>

      {aviso && (
        <div
          role="status"
          className="rounded-xl bg-lime-100 text-green-950 p-4 mb-4 flex items-center justify-between gap-3"
        >
          <span>{aviso}</span>

          <button
            type="button"
            aria-label="Cerrar aviso"
            onClick={() => setAviso("")}
            className="cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      <section className="calendar-layout">

        <aside className="calendar-tools">

          <div className="month-card">

            <div className="month-heading">
              <div>
                <span>
                  {MESES[mesVisible.getMonth()].toUpperCase()}
                </span>
                <strong>
                  {mesVisible.getFullYear()}
                </strong>
              </div>

              <div>
                <button
                  type="button"
                  aria-label="Mes anterior"
                  onClick={() =>
                    setMesVisible(
                      actual => cambiarMes(actual, -1)
                    )
                  }
                >
                  ‹
                </button>

                <button
                  type="button"
                  aria-label="Mes siguiente"
                  onClick={() =>
                    setMesVisible(
                      actual => cambiarMes(actual, 1)
                    )
                  }
                >
                  ›
                </button>
              </div>
            </div>

            <div className="week-labels">
              {["L", "M", "M", "J", "V", "S", "D"].map(
                (dia, i) => (
                  <span key={`${dia}-${i}`}>{dia}</span>
                )
              )}
            </div>

            <div className="month-grid">

              {dias.map(({ fecha, perteneceAlMes }) => {
                const seleccionada = mismaFecha(
                  fecha,
                  fechaSeleccionada
                );

                const tieneEvento = fechasConEventos.has(
                  fechaClave(fecha)
                );

                return (
                  <button
                    type="button"
                    key={fechaClave(fecha)}
                    onClick={() => seleccionarFecha(fecha)}
                    aria-pressed={seleccionada}
                    aria-current={
                      mismaFecha(fecha, hoy)
                        ? "date"
                        : undefined
                    }
                    aria-label={
                      formatearFecha(fecha) +
                      (tieneEvento ? ", con sesiones" : "")
                    }
                    className={[
                      perteneceAlMes ? "" : "muted",
                      seleccionada ? "selected" : "",
                      tieneEvento ? "has-event" : "",
                    ].filter(Boolean).join(" ")}
                  >
                    {fecha.getDate()}
                  </button>
                );
              })}

            </div>
          </div>

          <div className="connection-card">
            <span className="date-label">
              ESTADO DE CONEXIÓN
            </span>

            <h3>Conexiones de tu agenda</h3>

            <p>Integraciones en modo de demostración.</p>

            {["Calendar", "Meet"].map(servicio => (
              <button
                key={servicio}
                type="button"
                onClick={() => toggleConnection(servicio)}
              >
                <span className={
                  servicio === "Meet"
                    ? "service-icon meet"
                    : "service-icon"
                }>
                  {servicio === "Meet" ? "M" : "C"}
                </span>

                <span>
                  <strong>Google {servicio}</strong>
                  <small>Conexión simulada</small>
                </span>

                <b className={
                  connected.includes(servicio)
                    ? "online"
                    : ""
                }>
                  {connected.includes(servicio)
                    ? "Activo"
                    : "Conectar"}
                </b>
              </button>
            ))}
          </div>

          
          <div className="month-card">
            <span className="date-label">
              RESUMEN DE ACTIVIDAD
            </span>

            <h3 className="font-semibold text-base mt-2">
              Tu actividad
            </h3>

            <div
              className="grid grid-cols-2 gap-3 mt-4"
              aria-live="polite"
            >
              <div className="bg-lime-50 rounded-xl p-3">
                <strong className="block text-2xl text-green-900">
                  {confirmaciones.length}
                </strong>

                <span className="text-xs text-gray-600">
                  Asistencias confirmadas
                </span>
              </div>

              <div className="bg-amber-50 rounded-xl p-3">
                <strong className="block text-2xl text-amber-800">
                  {solicitudes.length}
                </strong>

                <span className="text-xs text-gray-600">
                  Tutorías solicitadas
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Registros de demostración.
            </p>
          </div>


        </aside>

        <div className="schedule min-w-0">

          <div className="schedule-head flex-wrap gap-3">
            <div>
              <span className="date-label">
                SESIONES PROGRAMADAS
              </span>

              <h2 aria-live="polite">
                {tituloAgenda}
              </h2>
            </div>

            <div className="view-switch">
              {VISTAS.map(opcion => (
                <button
                  type="button"
                  key={opcion.valor}
                  aria-pressed={vista === opcion.valor}
                  className={
                    vista === opcion.valor
                      ? "active"
                      : ""
                  }
                  onClick={() => setVista(opcion.valor)}
                >
                  {opcion.texto}
                </button>
              ))}
            </div>
          </div>

          {sesionesVisibles.length === 0 && (
            <article className="session-card">
              <div className="session-info">
                <h3>No tienes sesiones programadas</h3>

                <p>
                  Selecciona otra fecha o consulta
                  una vista más amplia.
                </p>
              </div>
            </article>
          )}

          {fechasVisibles.map(fecha => (
            <section key={fecha} className="mb-4">

              <div className="day-divider">
                <span>
                  {formatearFecha(
                    fechaDesdeClave(fecha)
                  ).toUpperCase()}
                </span>
                <i />
              </div>

              {sesionesVisibles
                .filter(sesion => sesion.fecha === fecha)
                .map(sesion => (
                  <TarjetaSesion
                    key={sesion.id}
                    sesion={sesion}
                    confirmada={
                      confirmaciones.includes(sesion.id)
                    }
                    onConfirmar={() =>
                      confirmarAsistencia(sesion.id)
                    }
                  />
                ))}

            </section>
          ))}

          {mostrarTutoria && (
              <section
                ref={formularioTutoriaRef}
                className="month-card mt-6 scroll-mt-28">

              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="text-xl font-semibold">
                  Solicitar tutoría
                </h3>

                <button
                  type="button"
                  aria-label="Cerrar formulario"
                  onClick={() => setMostrarTutoria(false)}
                >
                  ×
                </button>
              </div>

              <form
                onSubmit={solicitarTutoria}
                className="grid gap-4"
              >
                <label className="grid gap-1">
                  <span>Tema de la tutoría</span>

                  <input
                    required
                    maxLength={120}
                    value={tema}
                    onChange={e => setTema(e.target.value)}
                    placeholder="Ej. Análisis financiero"
                    className="w-full rounded-lg border border-gray-300 p-3"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  <label className="grid gap-1">
                    <span>Fecha propuesta</span>

                    <input
                      type="date"
                      required
                      min={fechaClave(hoy)}
                      value={fechaTutoria}
                      onChange={e =>
                        setFechaTutoria(e.target.value)
                      }
                      className="w-full min-w-0 rounded-lg border border-gray-300 p-3"
                    />
                  </label>

                  <label className="grid gap-1">
                    <span>Hora propuesta</span>

                    <input
                      type="time"
                      required
                      value={horaTutoria}
                      onChange={e =>
                        setHoraTutoria(e.target.value)
                      }
                      className="w-full min-w-0 rounded-lg border border-gray-300 p-3"
                    />
                  </label>

                </div>

                <label className="grid gap-1">
                  <span>Describe tu consulta</span>

                  <textarea
                    required
                    rows={4}
                    maxLength={1000}
                    value={mensaje}
                    onChange={e => setMensaje(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 p-3"
                    placeholder="¿En qué necesitas ayuda?"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-red-700">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap gap-3">

                  <button
                    type="submit"
                    className="primary-button"
                  >
                    Registrar solicitud de prueba
                  </button>

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() =>
                      setMostrarTutoria(false)
                    }
                  >
                    Cancelar
                  </button>

                </div>
              </form>

            </section>
          )}


          {solicitudes.length > 0 && (
  <section
    ref={solicitudesRef}
    className="mt-6 scroll-mt-28"
  >

              <div className="day-divider">
                <span>MIS SOLICITUDES DE TUTORÍA</span>
                <i />
              </div>

              {solicitudes.map(solicitud => (
                <article
                  key={solicitud.id}
                  className="month-card mb-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">

                    <span className="status pending">
                      {solicitud.estado.toUpperCase()} · DEMO
                    </span>

                    {solicitud.estado === "pendiente" && (
                      <button
                        type="button"
                        onClick={() =>
                          cancelarTutoria(solicitud.id)
                        }
                        className="rounded-lg border border-red-100 px-2 py-1 text-xs font-semibold text-red-400 hover:bg-red-50 cursor-pointer"
                      >
                        Cancelar solicitud
                      </button>
                    )}

                  </div>

                  <h4 className="text-base font-semibold wrap-break-word">
                    {solicitud.tema}
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    {formatearFecha(
                      fechaDesdeClave(solicitud.fecha)
                    )} · {solicitud.hora}
                  </p>

                  <div className="bg-gray-50 rounded-lg p-4 mt-3">
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap wrap-break-word">
                      {solicitud.mensaje}
                    </p>
                  </div>

                </article>
              ))}

            </section>
          )}


        </div>
      </section>
    </div>
  );
}
