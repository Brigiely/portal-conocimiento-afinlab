import type { Role } from "../types";
import type { AutorComunidad, PublicacionComunidad } from "../types/comunidad";

export const actoresDemo: Record<Role, AutorComunidad> = {
  student: { id: "comunidad-demo-alumno", nombre: "Alumno de demostración", rol: "alumno" },
  instructor: { id: "comunidad-demo-instructor", nombre: "Andrés Ruiz", rol: "instructor" },
};

export const tallerCursoDemo = {
  id: "comunidad-demo-taller-python",
  titulo: "Python aplicado a finanzas",
};

export const sesionCursoDemo = {
  id: "comunidad-demo-sesion-entorno",
  taller_id: tallerCursoDemo.id,
  titulo: "Entorno de trabajo y primeros datos financieros",
};

export const talleresComunidadDemo = [
  tallerCursoDemo,
  { id: "comunidad-demo-taller-investigacion", titulo: "Análisis estratégico de empresas" },
];

export const sesionesComunidadDemo = [
  sesionCursoDemo,
  {
    id: "comunidad-demo-sesion-tipos",
    taller_id: tallerCursoDemo.id,
    titulo: "Tipos de datos",
  },
  {
    id: "comunidad-demo-sesion-indicadores",
    taller_id: "comunidad-demo-taller-investigacion",
    titulo: "Indicadores para analizar una empresa",
  },
];

export const publicacionesDemo: readonly PublicacionComunidad[] = [
  {
    id: "comunidad-demo-aporte-1",
    autor_id: actoresDemo.student.id,
    tipo: "aporte",
    contenido: "Comparto la documentación de Python en español para quienes estén empezando.",
    enlace_adjunto: "https://docs.python.org/es/3/",
    creado_en: "2026-01-12T15:05:00Z",
  },
  {
    id: "comunidad-demo-pregunta-1",
    autor_id: actoresDemo.student.id,
    taller_id: sesionCursoDemo.taller_id,
    sesion_id: sesionCursoDemo.id,
    tipo: "pregunta",
    contenido: "¿Cómo compruebo que el notebook usa el entorno de Python que creé para el taller?",
    creado_en: "2026-01-13T16:10:00Z",
  },
  {
    id: "comunidad-demo-respuesta-1",
    autor_id: actoresDemo.instructor.id,
    taller_id: sesionCursoDemo.taller_id,
    sesion_id: sesionCursoDemo.id,
    padre_id: "comunidad-demo-pregunta-1",
    tipo: "comentario",
    contenido: "Abre el selector de kernel del notebook y elige el entorno del taller. Puedes comprobar la ruta con sys.executable.",
    creado_en: "2026-01-13T16:22:00Z",
  },
  {
    id: "comunidad-demo-pregunta-2",
    autor_id: actoresDemo.student.id,
    taller_id: tallerCursoDemo.id,
    sesion_id: "comunidad-demo-sesion-tipos",
    tipo: "pregunta",
    contenido: "¿Qué tipo de dato conviene usar para representar un porcentaje?",
    creado_en: "2026-01-14T14:20:00Z",
  },
];
