import { Icon } from "./Icon";
import type { Role, Seccion } from "../types";
import "./comunidad/portal.css";

type Props = {
  role: Role;
  setRole: (role: Role) => void;
  setActive: (seccion: Seccion) => void;
  query: string;
  setQuery: (query: string) => void;
  setMobileOpen: (open: boolean) => void;
  onCrearAporte: () => void;
};

export default function Topbar({ role, setRole, setActive, query, setQuery, setMobileOpen, onCrearAporte }: Props) {
  return (
        <header className="topbar topbar-portal">
          <button className="icon-button menu-button" onClick={() => setMobileOpen(true)} aria-label="Abrir menú"><Icon name="menu" /></button>
          <div className="search-box"><Icon name="search" size={19} /><input aria-label="Buscar en el portal" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar talleres, recursos o personas..." /></div>
          <div className="role-switch" role="group" aria-label="Rol de demostración">
            <button className={role === "student" ? "active" : ""} aria-pressed={role === "student"} onClick={() => { setRole("student"); setActive("Inicio"); }}>Alumno</button>
            <button className={role === "instructor" ? "active" : ""} aria-pressed={role === "instructor"} onClick={() => { setRole("instructor"); setActive("Inicio"); }}>Instructor</button>
          </div>
          <button className="icon-button notification" aria-label="Notificaciones"><Icon name="bell" /><span></span></button>
          <button
            type="button"
            className="primary-button topbar-accion"
            aria-haspopup={role === "student" ? "dialog" : undefined}
            onClick={role === "student" ? onCrearAporte : undefined}
          >
            <Icon name="plus" size={18} />
            <span>{role === "student" ? "Crear aporte" : "Crear sesión"}</span>
          </button>
        </header>
  );
}
