# Modelo de datos propuesto — Portal de conocimiento AFINLAB (Tarea T05)

## 1. Usuarios y permisos (`usuarios`)
* **Qué guarda:** la lista autorizada del semillero, su rol y sus preferencias.
* **Campos:**
  * `id`: identificador único del usuario.
  * `nombre`: nombre completo .
  * `correo`: correo institucional o personal autorizado .
  * `foto_url`: enlace a la foto de perfil.
  * `rol`: `alumno`, `instructor` o `ambos` (define si ve el selector superior).
  * `activo`: `true` / `false` (para habilitar o revocar acceso sin borrar historial).
  * `config_avisos`: preferencias de notificaciones del usuario.
  * `google_conectado`: estado de vinculación con Google Calendar / Meet.
  * `creado_en`: fecha de registro.

## 2. Talleres / Cursos (`talleres`)
* **Qué guarda:** cada curso o taller del portal .
* **Campos:**
  * `id`: identificador único del taller.
  * `titulo`: nombre del taller.
  * `descripcion`: resumen del contenido y objetivos.
  * `categoria`: etiqueta para los filtros de *Explorar talleres*.
  * `portada_url`: imagen principal del taller.
  * `modalidad`: `virtual` o `presencial`.
  * `cupos_maximos`: límite de vacantes disponibles.
  * `fecha_inicio` / `fecha_fin`: rango de fechas del taller.
  * `estado`: `borrador`, `publicado` o `finalizado`.
  * `instructor_id`: referencia al usuario (`usuarios.id`) que dicta el taller.

## 3. Módulos (`modulos`)
* **Qué guarda:** las unidades temáticas dentro de cada taller.
* **Campos:**
  * `id`: identificador único del módulo.
  * `taller_id`: taller al que pertenece (`talleres.id`).
  * `titulo`: nombre del módulo.
  * `orden`: número de posición (`1, 2, 3...`) para ordenarlos en el cronograma.
  * `estado`: `Borrador`, `Programado`, `En edición` o `Finalizado`.

## 4. Clases y sesiones (`sesiones`)
* **Qué guarda:** tanto las clases del contenido como las sesiones agendadas en el calendario.
* **Campos:**
  * `id`: identificador único de la sesión/clase.
  * `taller_id`: taller al que pertenece (`talleres.id`).
  * `modulo_id`: módulo asociado (`modulos.id`, opcional si es sesión general).
  * `titulo`: nombre de la clase o sesión.
  * `descripcion`: detalle corto del tema.
  * `duracion_min`: duración estimada en minutos.
  * `video_url`: enlace al video o grabación de la clase.
  * `fecha_hora_inicio` / `fecha_hora_fin`: fecha y hora programada (alimenta el calendario).
  * `modalidad`: `virtual` o `presencial`.
  * `meet_url`: enlace real de Google Meet.
  * `estado`: `Borrador`, `Programado`, `En edición` o `Finalizado`.

## 5. Materiales y recursos (`recursos`)
* **Qué guarda:** PDFs, presentaciones, repositorios, ejercicios y enlaces subidos por el instructor.
* **Campos:**
  * `id`: identificador único del recurso.
  * `taller_id`: taller al que pertenece (`talleres.id`).
  * `modulo_id` / `sesion_id`: módulo o clase específica donde aparece.
  * `titulo`: nombre visible del archivo o enlace.
  * `tipo`: `pdf`, `enlace`, `repositorio`, `ejercicio`.
  * `url`: enlace de descarga o acceso.
  * `subido_por`: usuario que lo cargó (`usuarios.id`).

## 6. Inscripciones (`inscripciones`)
* **Qué guarda:** qué alumnos están matriculados en qué talleres (separa *Mis talleres* de *Explorar talleres* y controla los cupos).
* **Campos:**
  * `id`: identificador único.
  * `usuario_id`: alumno inscrito (`usuarios.id`).
  * `taller_id`: taller (`talleres.id`).
  * `fecha_inscripcion`: fecha y hora en que presionó *Inscribirme*.
  * `estado`: `activa`, `completada` o `retirada`.

## 7. Asistencia (`asistencias`)
* **Qué guarda:** la confirmación previa del alumno en su calendario y el registro oficial del instructor.
* **Campos:**
  * `id`: identificador único.
  * `sesion_id`: sesión correspondiente (`sesiones.id`).
  * `usuario_id`: alumno (`usuarios.id`).
  * `confirmado_por_alumno`: `true` / `false` (cuando el alumno pulsa *Confirmar asistencia*).
  * `estado_instructor`: `pendiente`, `presente`, `ausente` o `justificada`.
  * `actualizado_en`: fecha y hora del último cambio.

## 8. Avance del alumno (`avance_clases`)
* **Qué guarda:** qué clases marcó como completadas cada alumno (mueve la barra de progreso y habilita logros/certificados).
* **Campos:**
  * `id`: identificador único.
  * `usuario_id`: alumno (`usuarios.id`).
  * `sesion_id`: clase completada (`sesiones.id`).
  * `completada`: `true` / `false`.
  * `fecha_completada`: fecha y hora en que la marcó como lista.

## 9. Comunidad, aportes y tutorías (`comunidad_posts` y `tutorias`)
* **Qué guarda:** preguntas por clase, aportes del botón *Crear aporte* y solicitudes de tutoría al instructor.
* **Campos de `comunidad_posts`:**
  * `id`: identificador único.
  * `autor_id`: usuario que publica (`usuarios.id`).
  * `taller_id`: taller relacionado (opcional).
  * `sesion_id`: clase relacionada (opcional).
  * `padre_id`: ID de la publicación original (si es una respuesta).
  * `tipo`: `pregunta`, `aporte` o `comentario`.
  * `contenido`: texto del mensaje o aporte.
  * `enlace_adjunto`: link opcional.
  * `creado_en`: fecha y hora de publicación.
* **Campos de `tutorias`:**
  * `id`: identificador único.
  * `alumno_id`: alumno que solicita (`usuarios.id`).
  * `instructor_id`: instructor asignado (`usuarios.id`).
  * `taller_id`: taller relacionado.
  * `motivo`: consulta o tema a revisar.
  * `fecha_propuesta`: fecha y hora sugerida.
  * `estado`: `pendiente`, `aceptada` o `completada`.

## 10. Notificaciones (`notificaciones`)
* **Qué guarda:** los avisos de la campana (nueva sesión, recordatorio, material nuevo, respuesta en comunidad).
* **Campos:**
  * `id`: identificador único.
  * `usuario_id`: destinatario (`usuarios.id`).
  * `titulo`: título corto del aviso.
  * `mensaje`: detalle de la notificación.
  * `tipo`: categoría del aviso.
  * `enlace_destino`: ruta del portal a la que lleva al hacer clic.
  * `leida`: `true` / `false`.
  * `creado_en`: fecha y hora del aviso.

## 11. Logros y certificados (`logros_usuario` y `certificados`)
* **Qué guarda:** insignias desbloqueadas y certificados emitidos automáticamente al cumplir reglas de asistencia y avance.
* **Campos de `logros_usuario`:**