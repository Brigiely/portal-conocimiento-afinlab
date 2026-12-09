import { createContext, useContext, useState } from "react";
import {
  publicacionesDemo,
  sesionesComunidadDemo,
  talleresComunidadDemo,
} from "../data/comunidad";
import type {
  AmbitoComunidad,
  AutorComunidad,
  BorradorPublicacion,
  ContextoPublicacion,
  HiloComunidad,
  PublicacionComunidad,
  ResultadoPublicacion,
} from "../types/comunidad";

export const MAX_CONTENIDO = 2000;
export const MAX_ENLACE = 2048;

export function obtenerHilos(
  publicaciones: readonly PublicacionComunidad[],
  ambito: AmbitoComunidad,
): HiloComunidad[] {
  const respuestas = new Map<string, PublicacionComunidad[]>();
  for (const publicacion of publicaciones) {
    if (!publicacion.padre_id) continue;
    const hilo = respuestas.get(publicacion.padre_id) ?? [];
    hilo.push(publicacion);
    respuestas.set(publicacion.padre_id, hilo);
  }

  return publicaciones
    .filter((publicacion) => {
      if (publicacion.padre_id || publicacion.tipo === "comentario") return false;
      switch (ambito.tipo) {
        case "todos": return true;
        case "general": return !publicacion.taller_id && !publicacion.sesion_id;
        case "taller": return publicacion.taller_id === ambito.taller_id;
        case "sesion": return publicacion.sesion_id === ambito.sesion_id;
      }
    })
    .reverse()
    .map((publicacion) => ({
      publicacion,
      respuestas: respuestas.get(publicacion.id) ?? [],
    }));
}

function validarContexto({ taller_id, sesion_id }: ContextoPublicacion): boolean {
  if (sesion_id) {
    return sesionesComunidadDemo.some((sesion) =>
      sesion.id === sesion_id && sesion.taller_id === taller_id,
    );
  }
  return !taller_id || talleresComunidadDemo.some((taller) => taller.id === taller_id);
}

function enlaceValido(enlace: string): boolean {
  if (
    enlace.length > MAX_ENLACE ||
    !/^https?:\/\/[^/?#]/i.test(enlace) ||
    /[\s\\\u0000-\u001f\u007f]/.test(enlace)
  ) return false;
  try {
    const url = new URL(enlace);
    return Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function useEstadoComunidad() {
  const [publicaciones, setPublicaciones] =
    useState<readonly PublicacionComunidad[]>(publicacionesDemo);

  function publicar(borrador: BorradorPublicacion, autor: AutorComunidad): ResultadoPublicacion {
    const contenido = borrador.contenido.trim();
    if (!contenido || contenido.length > MAX_CONTENIDO) {
      return {
        ok: false,
        campo: "contenido",
        mensaje: `Escribe un mensaje de entre 1 y ${MAX_CONTENIDO} caracteres.`,
      };
    }

    const enlace_adjunto = borrador.enlace_adjunto?.trim() || undefined;
    if (enlace_adjunto && !enlaceValido(enlace_adjunto)) {
      return { ok: false, campo: "enlace_adjunto", mensaje: "Introduce un enlace válido que comience con https:// o http://." };
    }

    let { taller_id, sesion_id } = borrador;
    if (borrador.tipo === "comentario") {
      const padre = publicaciones.find((post) =>
        post.id === borrador.padre_id && post.tipo !== "comentario" && !post.padre_id,
      );
      if (!padre) {
        return { ok: false, campo: "publicacion", mensaje: "La publicación original ya no está disponible." };
      }
      ({ taller_id, sesion_id } = padre);
    } else if (!validarContexto(borrador) || (borrador.tipo === "pregunta" && !sesion_id)) {
      return {
        ok: false,
        campo: "contexto",
        mensaje: borrador.tipo === "pregunta"
          ? "Selecciona un taller y una clase válidos para la pregunta."
          : "Selecciona un taller y una clase que correspondan.",
      };
    }

    const publicacion: PublicacionComunidad = {
      id: globalThis.crypto.getRandomValues(new Uint32Array(4)).join("-"),
      autor_id: autor.id,
      tipo: borrador.tipo,
      contenido,
      enlace_adjunto,
      taller_id,
      sesion_id,
      padre_id: borrador.tipo === "comentario" ? borrador.padre_id : undefined,
      creado_en: new Date().toISOString(),
    };
    setPublicaciones((actuales) => [...actuales, publicacion]);
    return { ok: true };
  }

  function eliminar(id: string, autor: AutorComunidad): boolean {
    const publicacion = publicaciones.find((post) =>
      post.id === id && post.autor_id === autor.id && post.tipo !== "comentario" && !post.padre_id,
    );
    if (!publicacion) return false;
    setPublicaciones((actuales) => actuales.filter((post) => post.id !== id && post.padre_id !== id));
    return true;
  }

  return { publicaciones, publicar, eliminar };
}

export const ComunidadContext = createContext<ReturnType<typeof useEstadoComunidad> | null>(null);

export function useComunidad() {
  const comunidad = useContext(ComunidadContext);
  if (!comunidad) throw new Error("La interfaz de Comunidad requiere ComunidadProvider.");
  return comunidad;
}
