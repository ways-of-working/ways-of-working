# Ingeniería de software en Google

https://arxiv.org/ftp/arxiv/papers/1702/1702.01715.pdf

Catalogamos y describimos las prácticas clave de ingeniería de software de Google.

El repositorio de código:

* La mayor parte del código de Google se guarda en un único repositorio de código fuente unificado, y todos los ingenieros tienen acceso a él.

* Casi todo el desarrollo ocurre en la "cabeza" (head) del repositorio, no en ramas.

* Sistemas automatizados ejecutan pruebas con frecuencia.

* Los árboles de código tienen responsables, y cualquier cambio en el código del árbol debe ser aprobado por un responsable.

El sistema de compilación:

* Cada paso de compilación debe ser "hermético": depende solo de sus entradas declaradas.

* Cada paso de compilación es determinista, así que los resultados se pueden guardar en caché "en la nube", y las recompilaciones son rápidas.

* Cada subárbol puede tener verificaciones previas al envío.

Revisión de código:

* Google ha construido excelentes herramientas web de revisión de código.

* Todos los cambios al repositorio principal de código fuente DEBEN ser revisados por al menos otro ingeniero.

* Las conversaciones de revisión de código de cada proyecto se copian automáticamente a la lista de correo del proyecto.

* Hay una sección "experimental" del repositorio donde no se aplican los requisitos normales de revisión de código.

* Se anima a los ingenieros a mantener pequeño cada cambio individual.

* Es preferible dividir los retos más grandes en cambios más pequeños que se puedan revisar fácilmente de una sola vez.

Pruebas:

* Las pruebas unitarias se fomentan mucho y se practican ampliamente.

* Las pruebas de integración y de regresión también se practican ampliamente.

* Las verificaciones previas al envío se pueden aplicar automáticamente como parte del proceso de revisión de código y de commit.

* Las pruebas de carga antes del despliegue también son obligatorias en Google.

* Google tiene herramientas automatizadas para medir la cobertura de las pruebas.

Seguimiento de errores:

* Damos seguimiento a errores, solicitudes de funciones, problemas de clientes y procesos (como lanzamientos o tareas de limpieza).
