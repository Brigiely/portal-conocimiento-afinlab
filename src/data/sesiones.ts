
export type TipoSesion =
  | "clase"
  | "taller"
  | "tutoria"
  | "comunidad";

export type Modalidad = "virtual" | "presencial";

export type Sesion = {
  id: string;
  titulo: string;
  instructor: string;
  taller: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  tipo: TipoSesion;
  modalidad: Modalidad;
  enlaceMeet?: string;
  ubicacion?: string;
};

export type SolicitudTutoria = {
  id: string;
  tema: string;
  fecha: string;
  hora: string;
  mensaje: string;
  estado: "pendiente" | "aceptada" | "rechazada";
};

// Genera una fecha local en formato YYYY-MM-DD.
export function fechaClave(fecha: Date): string {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
}

function fechaRelativa(dias: number): string {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + dias);
  return fechaClave(fecha);
}

// Datos provisionales para probar la interfaz.
// No representan sesiones reales del semillero.
export const sesionesDemo: Sesion[] = [
  {
    id: "demo-01",
    titulo: "Finanzas en Python — Sesión 5",
    instructor: "Andrés Ruiz",
    taller: "Python aplicado a finanzas",
    fecha: fechaRelativa(0),
    horaInicio: "16:00",
    horaFin: "17:30",
    tipo: "clase",
    modalidad: "virtual",
  },
  {
    id: "demo-02",
    titulo: "Diseño de investigación aplicada",
    instructor: "María Salazar",
    taller: "Metodología de investigación",
    fecha: fechaRelativa(0),
    horaInicio: "18:00",
    horaFin: "19:00",
    tipo: "taller",
    modalidad: "presencial",
    ubicacion: "Sala de innovación 204",
  },
  {
    id: "demo-03",
    titulo: "Revisión de avance — Proyecto final",
    instructor: "Carlos Mendoza",
    taller: "Análisis estratégico de empresas",
    fecha: fechaRelativa(1),
    horaInicio: "10:00",
    horaFin: "11:00",
    tipo: "tutoria",
    modalidad: "virtual",
  },
  {
    id: "demo-04",
    titulo: "Café de ideas",
    instructor: "Equipo AFINLAB",
    taller: "Comunidad de investigación",
    fecha: fechaRelativa(1),
    horaInicio: "15:30",
    horaFin: "17:00",
    tipo: "comunidad",
    modalidad: "virtual",
  },
  {
    id: "demo-05",
    titulo: "Análisis de datos financieros",
    instructor: "Andrés Ruiz",
    taller: "Python aplicado a finanzas",
    fecha: fechaRelativa(4),
    horaInicio: "16:00",
    horaFin: "18:00",
    tipo: "clase",
    modalidad: "virtual",
  },
];
