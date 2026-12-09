import { useEffect, useId, useRef } from "react";
import type { AutorComunidad } from "../../types/comunidad";
import FormularioPublicacion from "./FormularioPublicacion";
import { dialogo } from "./estilos";

type Props = {
  autor: AutorComunidad;
  onCancelar: () => void;
  onPublicar: () => void;
};

export default function DialogoAporte({ autor, onCancelar, onPublicar }: Props) {
  const referencia = useRef<HTMLDialogElement>(null);
  const titulo = useId();

  useEffect(() => {
    const dialogo = referencia.current;
    dialogo?.showModal();
    return () => dialogo?.close();
  }, []);

  return (
    <dialog
      ref={referencia}
      aria-labelledby={titulo}
      onCancel={(evento) => { evento.preventDefault(); onCancelar(); }}
      className={`${dialogo} max-w-md`}
    >
      <h2 id={titulo} className="mb-3 text-base font-bold text-[#26473b]">Crear aporte</h2>
      <FormularioPublicacion tipo="aporte" autor={autor} onCancelar={onCancelar} onPublicar={onPublicar} />
    </dialog>
  );
}
