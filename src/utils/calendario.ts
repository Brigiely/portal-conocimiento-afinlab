
// Nombres de los meses en español.
export const MESES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

// Representa cada casilla del calendario.
export type DiaCalendario = {
  fecha: Date;
  perteneceAlMes: boolean;
};

// Compara dos fechas sin considerar la hora.
export function mismaFecha(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

// Genera las semanas completas de un mes.
export function generarDiasMes(
  anio: number,
  mes: number
): DiaCalendario[] {
  const primerDia = new Date(anio, mes, 1);

  // La semana comienza el lunes.
  const desplazamiento = (primerDia.getDay() + 6) % 7;

  const totalDias = new Date(anio, mes + 1, 0).getDate();

  const totalCasillas =
    Math.ceil((desplazamiento + totalDias) / 7) * 7;

  return Array.from({ length: totalCasillas }, (_, i) => {
    const fecha = new Date(
      anio,
      mes,
      i - desplazamiento + 1
    );

    return {
      fecha,
      perteneceAlMes: fecha.getMonth() === mes,
    };
  });
}

// Permite avanzar o retroceder de mes.
export function cambiarMes(
  fecha: Date,
  cantidad: number
): Date {
  return new Date(
    fecha.getFullYear(),
    fecha.getMonth() + cantidad,
    1
  );
}

// Formatea una fecha para mostrarla al usuario.
export function formatearFecha(fecha: Date): string {
  return fecha.toLocaleDateString("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
