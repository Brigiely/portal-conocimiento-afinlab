export type TipoPublicacion = "pregunta" | "aporte" | "comentario";

export type ContextoPublicacion = {
  taller_id?: string;
  sesion_id?: string;
};

export type PublicacionComunidad = ContextoPublicacion & {
  id: string;
  autor_id: string;
  padre_id?: string;
  tipo: TipoPublicacion;
  contenido: string;
  enlace_adjunto?: string;
  creado_en: string;
};

export type AutorComunidad = {
  id: string;
  nombre: string;
  rol: "alumno" | "instructor";
};

export type BorradorPublicacion = Pick<
  PublicacionComunidad,
  "tipo" | "contenido" | "enlace_adjunto" | "padre_id" | "taller_id" | "sesion_id"
>;

export type AmbitoComunidad =
  | { tipo: "todos" | "general" }
  | { tipo: "taller"; taller_id: string }
  | { tipo: "sesion"; sesion_id: string };

export type HiloComunidad = {
  publicacion: PublicacionComunidad;
  respuestas: PublicacionComunidad[];
};

export type CampoPublicacion = "contenido" | "enlace_adjunto" | "contexto" | "publicacion";

export type ResultadoPublicacion =
  | { ok: true }
  | { ok: false; campo: CampoPublicacion; mensaje: string };
