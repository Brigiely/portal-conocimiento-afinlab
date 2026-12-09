import type { ReactNode } from "react";
import { ComunidadContext, useEstadoComunidad } from "../../hooks/useComunidad";

export default function ComunidadProvider({ children }: { children: ReactNode }) {
  const comunidad = useEstadoComunidad();
  return <ComunidadContext.Provider value={comunidad}>{children}</ComunidadContext.Provider>;
}
