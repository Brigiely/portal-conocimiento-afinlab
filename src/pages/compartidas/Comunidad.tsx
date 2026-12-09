import { useEffect, useRef } from "react";
import Conversacion from "../../components/comunidad/Conversacion";
import { mensajeExito } from "../../components/comunidad/estilos";
import type { Role } from "../../types";

export default function Comunidad({ role, aportesGlobales }: { role: Role; aportesGlobales: number }) {
  const titulo = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (aportesGlobales) titulo.current?.focus();
  }, [aportesGlobales]);

  return (
    <div className="content">
      <header className="mb-5">
        <span className="date-label">SEMILLERO AFINLAB</span>
        <h1 ref={titulo} tabIndex={-1} className="scroll-mt-28">Comunidad</h1>
        <p className="text-sm text-[#52635a]">Datos de demostración. Las publicaciones nuevas se conservan hasta recargar el portal.</p>
      </header>
      <div role="status">
        {aportesGlobales > 0 && <p className={`mb-4 ${mensajeExito}`}>Tu aporte se publicó en Comunidad.</p>}
      </div>
      <Conversacion key={aportesGlobales} role={role} />
    </div>
  );
}
