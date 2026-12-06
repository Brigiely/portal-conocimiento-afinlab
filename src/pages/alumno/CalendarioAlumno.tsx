
import { useState } from "react";
import { Icon } from "../../components/Icon";
import type { PageProps } from "../../types";

import {
  MESES,
  mismaFecha,
  generarDiasMes,
  cambiarMes,
  formatearFecha,
} from "../../utils/calendario";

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

  const dias = generarDiasMes(
    mesVisible.getFullYear(),
    mesVisible.getMonth()
  );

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

  function irAHoy() {
    seleccionarFecha(new Date());
  }

  return (
    <div className="content calendar-page">

      {/* Encabezado */}
      <section className="page-intro calendar-intro">
        <div>
          <span className="date-label">
            AGENDA DEL SEMILLERO
          </span>

          <h1>Calendario <em>& encuentros.</em></h1>

          <p>
            Organiza tus sesiones, tutorías y espacios
            de investigación.
          </p>
        </div>

        <div className="calendar-actions">
          <button
            className="secondary-button"
            onClick={irAHoy}
            type="button"
          >
            <Icon name="calendar" size={16} />
            Hoy
          </button>

          <button
            className="primary-button"
            type="button"
            disabled
            title="Disponible en una próxima etapa"
          >
            <Icon name="plus" size={17} />
            Solicitar tutoría
          </button>
        </div>
      </section>

      <section className="calendar-layout">

        {/* Panel lateral */}
        <aside className="calendar-tools">

          {/* Calendario mensual */}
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
                  <span key={`${dia}-${i}`}>
                    {dia}
                  </span>
                )
              )}
            </div>

            <div className="month-grid">
              {dias.map(({ fecha, perteneceAlMes }) => {
                const seleccionada = mismaFecha(
                  fecha,
                  fechaSeleccionada
                );

                return (
                  <button
                    type="button"
                    key={fecha.getTime()}
                    onClick={() => seleccionarFecha(fecha)}
                    aria-label={formatearFecha(fecha)}
                    aria-pressed={seleccionada}
                    aria-current={
                      mismaFecha(fecha, hoy)
                        ? "date"
                        : undefined
                    }
                    className={[
                      perteneceAlMes ? "" : "muted",
                      seleccionada ? "selected" : "",
                    ].filter(Boolean).join(" ")}
                  >
                    {fecha.getDate()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conexiones provisionales */}
          <div className="connection-card">
            <span className="date-label">
              ESTADO DE CONEXIÓN
            </span>

            <h3>Conexiones de tu agenda</h3>

            <p>
              Integraciones en modo de demostración.
            </p>

            <button
              type="button"
              onClick={() => toggleConnection("Calendar")}
            >
              <span className="service-icon">C</span>

              <span>
                <strong>Google Calendar</strong>
                <small>Conexión simulada</small>
              </span>

              <b className={
                connected.includes("Calendar")
                  ? "online"
                  : ""
              }>
                {connected.includes("Calendar")
                  ? "Activo"
                  : "Conectar"}
              </b>
            </button>

            <button
              type="button"
              onClick={() => toggleConnection("Meet")}
            >
              <span className="service-icon meet">M</span>

              <span>
                <strong>Google Meet</strong>
                <small>Conexión simulada</small>
              </span>

              <b className={
                connected.includes("Meet")
                  ? "online"
                  : ""
              }>
                {connected.includes("Meet")
                  ? "Activo"
                  : "Conectar"}
              </b>
            </button>
          </div>
        </aside>

        {/* Agenda de la fecha seleccionada */}
        <div className="schedule">

          <div className="schedule-head">
            <div>
              <span className="date-label">
                SESIONES PROGRAMADAS
              </span>

              <h2 aria-live="polite">
                {mismaFecha(fechaSeleccionada, hoy)
                  ? "Hoy, "
                  : ""}
                {formatearFecha(fechaSeleccionada)}
              </h2>
            </div>

            <div className="view-switch">
              <button type="button" className="active">
                Día
              </button>
              <button type="button" disabled>
                Semana
              </button>
              <button type="button" disabled>
                Mes
              </button>
            </div>
          </div>

          {/* Estado provisional */}
          <div className="day-divider">
            <span>
              {formatearFecha(fechaSeleccionada).toUpperCase()}
            </span>
            <i />
          </div>

          <article className="session-card">
            <div className="session-info">
              <h3>Agenda en preparación</h3>
              <p>
                Las sesiones estarán disponibles cuando
                incorporemos los datos del calendario.
              </p>
            </div>
          </article>

        </div>
      </section>
    </div>
  );
}
