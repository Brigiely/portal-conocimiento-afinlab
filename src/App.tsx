import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ComunidadProvider from "./components/comunidad/ComunidadProvider";
import DialogoAporte from "./components/comunidad/DialogoAporte";
import { actoresDemo } from "./data/comunidad";
import { useRol } from "./auth/useRol";
import type { PageProps, Role, Seccion } from "./types";

import AlumnoInicio from "./pages/alumno/Inicio";
import AlumnoTalleres from "./pages/alumno/Talleres";
import AlumnoCurso from "./pages/alumno/Curso";
import InstructorInicio from "./pages/instructor/Inicio";
import MisTalleres from "./pages/instructor/MisTalleres";
import Alumnos from "./pages/instructor/Alumnos";
import Calendario from "./pages/compartidas/Calendario";
import Comunidad from "./pages/compartidas/Comunidad";
import Recursos from "./pages/compartidas/Recursos";

/** Decide qué página mostrar según la sección activa y el rol. */
function Pagina({ active, role, aportesGlobales, ...props }: PageProps & {
  active: Seccion;
  aportesGlobales: number;
}) {
  const pageProps = { role, ...props };
  switch (active) {
    case "Inicio": return role === "student" ? <AlumnoInicio {...pageProps} /> : <InstructorInicio />;
    case "Talleres": return <AlumnoTalleres {...pageProps} />;
    case "Curso": return <AlumnoCurso {...pageProps} />;
    case "Mis talleres": return <MisTalleres />;
    case "Alumnos": return <Alumnos />;
    case "Calendario": return <Calendario {...pageProps} />;
    case "Comunidad": return <Comunidad role={role} aportesGlobales={aportesGlobales} />;
    case "Recursos": return <Recursos />;
  }
}

export default function App() {
  const [role, setRole] = useRol();
  const [active, setActive] = useState<Seccion>("Inicio");
  const [query, setQuery] = useState("");
  const [connected, setConnected] = useState<string[]>(["Calendar"]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mostrarAporte, setMostrarAporte] = useState(false);
  const [aportesGlobales, setAportesGlobales] = useState(0);

  const toggleConnection = (service: string) => {
    setConnected((current) => current.includes(service)
      ? current.filter((item) => item !== service)
      : [...current, service]);
  };

  function navegar(seccion: Seccion) {
    if (seccion !== "Comunidad") setAportesGlobales(0);
    setActive(seccion);
  }

  return (
    <ComunidadProvider>
      <div className="app-shell">
        <Sidebar role={role} active={active} setActive={navegar} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <main>
          <Topbar
            role={role} setRole={setRole} setActive={navegar} query={query}
            setQuery={setQuery} setMobileOpen={setMobileOpen} onCrearAporte={() => setMostrarAporte(true)}
          />
          <Pagina
            active={active} role={role} setActive={navegar} query={query}
            connected={connected} toggleConnection={toggleConnection} aportesGlobales={aportesGlobales}
          />
          {mostrarAporte && (
            <DialogoAporte
              autor={actoresDemo.student}
              onCancelar={() => setMostrarAporte(false)}
              onPublicar={() => {
                setMostrarAporte(false);
                setAportesGlobales((total) => total + 1);
                navegar("Comunidad");
              }}
            />
          )}
        </main>
      </div>
    </ComunidadProvider>
  );
}
