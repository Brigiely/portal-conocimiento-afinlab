
// ======================================================
// MODELOS PROVISIONALES BASADOS EN T05
// ======================================================

export type Modalidad = "virtual" | "presencial";

export type EstadoSesion =
  | "Borrador"
  | "Programado"
  | "En edición"
  | "Finalizado";

export type TipoSesion =
  | "clase"
  | "taller"
  | "tutoria"
  | "comunidad";

export type UsuarioRegistro = {
  id: string;
  nombre: string;
  rol: "alumno" | "instructor" | "ambos";
};

export type TallerRegistro = {
  id: string;
  titulo: string;
  instructor_id: string;
};

export type SesionRegistro = {
  id: string;
  taller_id: string;
  modulo_id?: string | null;
  titulo: string;
  descripcion: string;
  duracion_min: number;
  video_url?: string | null;
  fecha_hora_inicio: string;
  fecha_hora_fin: string;
  modalidad: Modalidad;
  meet_url?: string | null;
  estado: EstadoSesion;
};

export type InscripcionRegistro = {
  id: string;
  usuario_id: string;
  taller_id: string;
  fecha_inscripcion: string;
  estado: "activa" | "completada" | "retirada";
};

export type AsistenciaRegistro = {
  id: string;
  sesion_id: string;
  usuario_id: string;
  confirmado_por_alumno: boolean;
  estado_instructor:
    | "pendiente"
    | "presente"
    | "ausente"
    | "justificada";
  actualizado_en: string;
};

export type TutoriaRegistro = {
  id: string;
  alumno_id: string;
  instructor_id: string;
  taller_id: string;
  motivo: string;
  fecha_propuesta: string;
  estado: "pendiente" | "aceptada" | "completada";
};

// ======================================================
// MODELOS PARA LA INTERFAZ
// ======================================================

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

// Información exclusivamente visual.
// No forma parte del modelo de base de datos T05.
type DetalleVisual = {
  tipo: TipoSesion;
  ubicacion?: string;
};

// ======================================================
// FUNCIONES DE FECHA
// ======================================================

export function fechaClave(fecha: Date): string {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
}

function horaClave(fecha: Date): string {
  const horas = String(fecha.getHours()).padStart(2, "0");
  const minutos = String(fecha.getMinutes()).padStart(2, "0");

  return `${horas}:${minutos}`;
}

function fechaHoraRelativa(
  dias: number,
  hora: number,
  minutos = 0
): string {
  const fecha = new Date();

  fecha.setDate(fecha.getDate() + dias);
  fecha.setHours(hora, minutos, 0, 0);

  return fecha.toISOString();
}

// ======================================================
// DATOS SIMULADOS — NO REPRESENTAN USUARIOS REALES
// ======================================================

export const alumnoDemoId = "demo-alumno-01";

const usuariosDemo: UsuarioRegistro[] = [
  {
    id: alumnoDemoId,
    nombre: "Alumno de demostración",
    rol: "alumno",
  },
  {
    id: "demo-instructor-01",
    nombre: "Andrés Ruiz",
    rol: "instructor",
  },
  {
    id: "demo-instructor-02",
    nombre: "María Salazar",
    rol: "instructor",
  },
  {
    id: "demo-instructor-03",
    nombre: "Carlos Mendoza",
    rol: "instructor",
  },
];

export const talleresDemo: TallerRegistro[] = [
  {
    id: "demo-taller-01",
    titulo: "Python aplicado a finanzas",
    instructor_id: "demo-instructor-01",
  },
  {
    id: "demo-taller-02",
    titulo: "Metodología de investigación",
    instructor_id: "demo-instructor-02",
  },
  {
    id: "demo-taller-03",
    titulo: "Análisis estratégico de empresas",
    instructor_id: "demo-instructor-03",
  },
];

const inscripcionesDemo: InscripcionRegistro[] =
  talleresDemo.map((taller, indice) => ({
    id: `demo-inscripcion-${indice + 1}`,
    usuario_id: alumnoDemoId,
    taller_id: taller.id,
    fecha_inscripcion: fechaHoraRelativa(-7, 10),
    estado: "activa",
  }));

const registrosDemo: SesionRegistro[] = [
  {
    id: "demo-01",
    taller_id: "demo-taller-01",
    titulo: "Finanzas en Python — Sesión 5",
    descripcion: "Python aplicado a finanzas",
    duracion_min: 90,
    fecha_hora_inicio: fechaHoraRelativa(0, 16),
    fecha_hora_fin: fechaHoraRelativa(0, 17, 30),
    modalidad: "virtual",
    estado: "Programado",
  },
  {
    id: "demo-02",
    taller_id: "demo-taller-02",
    titulo: "Diseño de investigación aplicada",
    descripcion: "Metodología de investigación",
    duracion_min: 60,
    fecha_hora_inicio: fechaHoraRelativa(0, 18),
    fecha_hora_fin: fechaHoraRelativa(0, 19),
    modalidad: "presencial",
    estado: "Programado",
  },
  {
    id: "demo-03",
    taller_id: "demo-taller-03",
    titulo: "Revisión de avance — Proyecto final",
    descripcion: "Revisión académica",
    duracion_min: 60,
    fecha_hora_inicio: fechaHoraRelativa(1, 10),
    fecha_hora_fin: fechaHoraRelativa(1, 11),
    modalidad: "virtual",
    estado: "Programado",
  },
  {
    id: "demo-04",
    taller_id: "demo-taller-02",
    titulo: "Café de ideas",
    descripcion: "Comunidad de investigación",
    duracion_min: 90,
    fecha_hora_inicio: fechaHoraRelativa(1, 15, 30),
    fecha_hora_fin: fechaHoraRelativa(1, 17),
    modalidad: "virtual",
    estado: "Programado",
  },
  {
    id: "demo-05",
    taller_id: "demo-taller-01",
    titulo: "Análisis de datos financieros",
    descripcion: "Aplicaciones financieras",
    duracion_min: 120,
    fecha_hora_inicio: fechaHoraRelativa(4, 16),
    fecha_hora_fin: fechaHoraRelativa(4, 18),
    modalidad: "virtual",
    estado: "Programado",
  },
];

const detallesVisuales: Record<string, DetalleVisual> = {
  "demo-01": { tipo: "clase" },
  "demo-02": {
    tipo: "taller",
    ubicacion: "Sala de innovación 204",
  },
  "demo-03": { tipo: "tutoria" },
  "demo-04": { tipo: "comunidad" },
  "demo-05": { tipo: "clase" },
};

// ======================================================
// ADAPTADOR: REGISTROS T05 -> INTERFAZ DEL CALENDARIO
// ======================================================

export function adaptarSesion(
  registro: SesionRegistro,
  taller: TallerRegistro,
  instructor: UsuarioRegistro,
  detalle?: DetalleVisual
): Sesion {
  const inicio = new Date(registro.fecha_hora_inicio);
  const fin = new Date(registro.fecha_hora_fin);

  return {
    id: registro.id,
    titulo: registro.titulo,
    instructor: instructor.nombre,
    taller: taller.titulo,
    fecha: fechaClave(inicio),
    horaInicio: horaClave(inicio),
    horaFin: horaClave(fin),
    tipo: detalle?.tipo ?? "clase",
    modalidad: registro.modalidad,
    enlaceMeet: registro.meet_url ?? undefined,
    ubicacion: detalle?.ubicacion,
  };
}

export function obtenerSesionesAlumno(
  alumnoId: string,
  sesiones: SesionRegistro[],
  inscripciones: InscripcionRegistro[],
  talleres: TallerRegistro[],
  usuarios: UsuarioRegistro[],
  detalles: Record<string, DetalleVisual> = {}
): Sesion[] {
  const talleresInscritos = new Set(
    inscripciones
      .filter(
        inscripcion =>
          inscripcion.usuario_id === alumnoId &&
          inscripcion.estado === "activa"
      )
      .map(inscripcion => inscripcion.taller_id)
  );

  const resultado: Sesion[] = [];

  for (const registro of sesiones) {
    if (!talleresInscritos.has(registro.taller_id)) {
      continue;
    }

    if (
      registro.estado !== "Programado" &&
      registro.estado !== "Finalizado"
    ) {
      continue;
    }

    const taller = talleres.find(
      item => item.id === registro.taller_id
    );

    if (!taller) continue;

    const instructor = usuarios.find(
      usuario => usuario.id === taller.instructor_id
    );

    if (!instructor) continue;

    const inicio = new Date(registro.fecha_hora_inicio);
    const fin = new Date(registro.fecha_hora_fin);

    if (
      !Number.isFinite(inicio.getTime()) ||
      !Number.isFinite(fin.getTime()) ||
      fin.getTime() <= inicio.getTime()
    ) {
      continue;
    }

    resultado.push(
      adaptarSesion(
        registro,
        taller,
        instructor,
        detalles[registro.id]
      )
    );
  }

  return resultado;
}

// Conservamos esta exportación para que
// CalendarioAlumno.tsx siga funcionando.
export const sesionesDemo = obtenerSesionesAlumno(
  alumnoDemoId,
  registrosDemo,
  inscripcionesDemo,
  talleresDemo,
  usuariosDemo,
  detallesVisuales
);
