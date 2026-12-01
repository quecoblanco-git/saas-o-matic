# Instrucciones para Codex en SaaS-O-Matic

- Consulta [los requisitos](docs/requirements.md) y [las decisiones vigentes](ai-workspace/03-technical-decisions.md). Ante una ambigüedad de negocio, documenta las alternativas y pide la decisión al responsable.
- Trabaja por tareas acotadas y respeta el alcance autorizado para editar.
- Registra las decisiones humanas como DT y las intervenciones significativas como IA en el [diario](ai-workspace/04-development-log.md). Si participan ChatGPT y Codex, distingue sus instrucciones, propuestas y acciones.
- Conserva el prompt original o una referencia precisa. Enlaza las evidencias existentes y marca como retrospectiva cualquier aclaración histórica, con su fuente y fecha de registro.
- Usa **propuesto** para una opción presentada, **implementado** para una acción realizada y **validado** para el alcance comprobado. Indica quién verificó, el método y el resultado. Identifica también las pruebas omitidas o comunicadas por terceros.
- Registra por separado quién autorizó el trabajo y quién aceptó el resultado, con su evidencia. Si falta constancia, indica «pendiente» o «no consta».
- Conserva las instrucciones relevantes durante el desarrollo, preferentemente antes de ejecutar la tarea o al cerrarla.

## Desarrollo

- **Arquitectura.** Mantén la interfaz en React y las llamadas HTTP en la capa API del frontend. En el backend, usa Express para las rutas, Zod para validar entradas y Prisma para acceder a SQLite. Conserva el cálculo de facturación en su módulo.
- **Planificación.** Para tareas significativas, presenta un plan breve con criterios de aceptación antes de implementar. Divide las funcionalidades complejas en cambios pequeños y solicita aprobación para decisiones de negocio, cambios de arquitectura o ampliaciones de alcance.
- **Código.** Sigue las convenciones TypeScript del módulo y reutiliza la lógica existente. Prioriza la legibilidad, limita los cambios a los archivos necesarios y evita dependencias, duplicaciones y refactorizaciones ajenas al objetivo. Escribe comentarios breves en español cuando aclaren una decisión.
- **Pruebas.** Si cambia el comportamiento, actualiza o añade pruebas y ejecuta las relevantes. Para operaciones críticas de persistencia, comprueba el resultado en SQLite real. Antes de cerrar cambios importantes, ejecuta `npm run verify` desde la raíz.
- **Revisión.** Resume qué archivos cambiaron y por qué. Comunica errores y avisos.

## Gestión de Git y GitHub

- **Codex** consulta el estado y revisa el diff. Para cada commit propón los archivos concretos, un único propósito y un mensaje claro y profesional, preferiblemente según Conventional Commits. Prepara los comandos exactos de PowerShell para que el usuario los ejecute manualmente y después comprueba el resultado mediante consultas de solo lectura.
- **Solo el usuario** ejecuta `git add`, `git commit`, `git push`, `merge`, `rebase` y `reset`. También le corresponde crear, cambiar, fusionar o eliminar ramas y modificar etiquetas o versiones. Completar una tarea mantiene este reparto de responsabilidades.
- **Protección de la entrega.** Conserva `main` como rama principal de la entrega original y preserva la etiqueta `v1.0.0`. Trabaja en `entrevista-roams` para las mejoras posteriores, salvo instrucción expresa. Propón cambios en `main` o en la entrega original únicamente si el usuario los solicita expresamente.
