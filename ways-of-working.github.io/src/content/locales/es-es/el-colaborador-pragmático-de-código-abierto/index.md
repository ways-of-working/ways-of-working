# El colaborador pragmático de código abierto

https://diurnal.st/2025/03/02/the-pragmatic-open-source-contributor.html

Fragmentos editados para mayor enfoque.

Contenido:

* Paso 0: Hable con el área legal
* Paso 1: Conozca el terreno
* Paso 2: Consiga el apoyo de los mantenedores
* Paso 3: Haga el trabajo
* Paso 4: Haga el otro trabajo
* Paso 5: La recta final
* Paso 6: Cierre bien

A veces tengo la sensación de que los programadores asalariados evitan corregir o ampliar código abierto por alguna combinación de lo siguiente:

* No creen que sea parte de su trabajo.

* Su empleador no cree que sea parte de su trabajo, y/o no tiene la infraestructura legal ni la voluntad necesarias.

* Se han frustrado en el pasado con solicitudes de parches rechazadas o ignoradas.

* Les preocupa el tiempo que exige todo el proceso.

Son barreras comprensibles que me gustaría derribar. En términos más amplios, tengo dos objetivos con esta guía.

Primero, espero fomentar el conocimiento compartido que representa el software de código abierto. Sobre todo si trabaja en entornos de mayor escala o adopta pronto tecnologías nuevas prometedoras, tiene una gran oportunidad de detectar problemas y áreas de mejora que pueden beneficiar a todos.

Segundo, busco ofrecer una guía práctica de cómo hacer este tipo de trabajo con éxito y fijar expectativas sobre lo que puede esperar y lo que se esperará de usted. He contribuido a muchos proyectos a lo largo de los años, en general siguiendo el patrón de identificar algún código que resuelve el 95% de mi problema y contribuir de vuelta el 5% que falta. También he trabajado más a fondo en una sola comunidad de código abierto, OpenStack, donde las contribuciones públicas y la coordinación distribuida son lo normal.


## Paso 0: Hable con el área legal

**Antes de hacer cualquier otra cosa, consiga la aprobación de su área legal.** Incluso si contribuye a un proyecto que no tiene un Acuerdo de Licencia de Colaborador (Contributor License Agreement, CLA), tiene el deber de asegurarse de no agregar riesgo para su empresa ni para usted. Idealmente, esta conversación termina con la aprobación para firmar cualquier CLA revisado; los CLA corporativos (CCLA), si el proyecto los admite, pueden permitir que los nuevos integrantes de su equipo gestionen sus licencias por su cuenta, y resisten el paso del tiempo mucho mejor que los CLA individuales ligados a un solo empleado.

Esto puede ser un poco cuesta arriba, pero en mi experiencia es sobre todo una cuestión de tiempo. Quizá necesite algo de paciencia para explicarles a todas las partes interesadas el caso de negocio para contribuir al código abierto, y los posibles riesgos. Normalmente me apoyo en el siguiente argumento:

* Actualmente usamos el sistema de código abierto X, y aporta valor al negocio por sus capacidades y su rentabilidad, es decir, normalmente es gratis, "como en cerveza gratis".

* Sin embargo, no puede atender un nuevo caso de uso del negocio sin modificaciones.

* El esfuerzo de modificarlo es pequeño en comparación con rodear la limitación.

* No necesitamos exponer código propietario ni lo haremos.

* Adaptar el código en privado (hacer un fork) introduce una carga de mantenimiento a largo plazo y agrega riesgo. Es probable que X cambie en el futuro de una forma que requiera rehacer buena parte de nuestras adaptaciones y, por lo tanto, nos impida hacer actualizaciones de seguridad.

* Adaptar el código en público reduce este riesgo y (sobre todo si X es muy conocido en la industria) incluso puede servir para atraer nuevo talento al aumentar la visibilidad de la empresa.

* Por lo tanto, contribuir a X es lo que más le conviene al negocio.

**Nunca he visto fallar este argumento si hay suficiente motivación.** Pero seguro hay excepciones. Algo que hay que recordar es que no está defendiendo hacer el trabajo en sí ni estimar el tiempo o el retorno de la inversión; está defendiendo tener la opción. Sin embargo, debe estar listo para dar ejemplos concretos del tipo de contribuciones que podría hacer.

## Paso 1: Conozca el terreno

**Veo que los desarrolladores con frecuencia se saltan este paso y van directo a enviar un parche.** Esto puede causar frustración tanto a usted como a los mantenedores. Revisar rápido cualquier proceso de contribución definido y ponerse en los zapatos de los mantenedores con frecuencia evita estos problemas.

**¿Cuál es el proceso de contribución?** ¿Necesita firmar primero un CLA? ¿Se aceptan pull requests en el repositorio? ¿Puede encontrar ejemplos de contribuciones externas? ¿Cómo respondieron los mantenedores a la solicitud de contribución? ¿Puede aprender algo de eso?

**¿Qué tan activos son los mantenedores?** ¿Revisan parches todos los días, o parece más esporádico? ¿Nota algún patrón en cómo y cuándo responden las preguntas? ¿Hay un modelo de mantenedores compartido o un solo dueño? Si es compartido, ¿quién parece el más activo últimamente?

**¿Cuánto va a tardar esto, siendo realistas?** ¿Cuál es la latencia entre que se abre un pull request y se fusiona? ¿Cuánto de eso es esperar al autor del parche y cuánto a la retroalimentación de los mantenedores? ¿Cuántos parches cree que va a necesitar, y hay que hacerlos en serie? Con esto normalmente puede obtener una estimación aproximada, pero también tengo una regla práctica: espere de dos semanas a un mes para que se integre una corrección de error, y de tres meses a un año para un trabajo importante de funcionalidad. Mucho de eso depende de cuánta atención le dedique a cuidar el proceso.

## Paso 2: Consiga el apoyo de los mantenedores

**Para cambios pequeños, normalmente puede saltarse este paso.** Pero si piensa hacer cambios importantes al código, invertir tiempo aquí hará que todo el proceso sea mucho más fluido. Su objetivo es identificar al menos a un mantenedor que le ayude a impulsar su cambio.

**Busque a los mantenedores donde están.** ¿Tienen un canal de Slack que usan para coordinar cambios y compartir información? ¿Una reunión quincenal de un grupo de interés especial (SIG)? ¿Una lista de correo? Averigüe cuál es su forma de comunicación preferida y luego preséntese. Cuente un poco quién es usted, por qué le interesa contribuir al proyecto y qué problema intenta resolver.

**Siga el proceso formal de propuestas.** Si el proyecto usa un sistema de propuestas (p. ej., la Kubernetes Enhancement Proposal [KEP]), aprenda cómo enviar una propuesta. Puede hablar con los mantenedores antes de hacer una propuesta, o avisarles después de haberla enviado. Sigo pensando que aquí es importante una "presentación cálida": contactar en persona a los mantenedores para hacerles saber que está abierto a conversar y que va en serio con el proceso de hacer una contribución importante.

**Acuerden el alcance y deje constancia por escrito.** Si en sus conversaciones con los mantenedores llegan a un acuerdo sobre cuál será el alcance de su contribución y, sobre todo, qué se puede considerar fuera de alcance, asegúrese de ponerlo por escrito en algún lugar público. Puede ayudar a dar contexto a otros mantenedores que quizá revisen el trabajo más adelante. En general, esta información también debería estar en un documento de propuesta, si existe ese proceso, pero aun así es útil tener otros registros.

## Paso 3: Haga el trabajo

**No tenga miedo de hacer un fork.** A algunas personas les da escalofríos la palabra "fork". En lo personal, cuando trabajo en contribuciones de código abierto, siempre hago un fork del proyecto, hago ahí los parches y uso el fork internamente durante un tiempo. Está haciendo un intercambio entre la velocidad de entrega (aprovechar su parche de inmediato) y la carga de mantenimiento (llevar su fork a través de las actualizaciones); en mis lugares de trabajo lo primero normalmente gana, según qué tan seguido espere traer los cambios del proyecto original. Hacer un fork interno también le permite probar sus cambios en combate, en un entorno real, antes de enviar los parches al proyecto original. Con frecuencia encuentro errores así, o puedo corregir supuestos equivocados sobre cómo funciona algo en la práctica.

**Trabaje hacia atrás desde el resultado específico que quiere.** Esfuércese por encontrar un mecanismo genérico que ayude a lograr ese resultado (y quizá otros). Por ejemplo, en este viejo parche de webpack, lo que quería era una forma de poner el SHA de un commit de Git en el nombre de los archivos generados por webpack. En vez de programar este caso de forma explícita, propuse una forma de permitir que los plugins admitieran nuevos marcadores de posición en los patrones de nombre de archivo. Eso me permitió atender mis necesidades en un plugin aparte, y parece que le ha sido útil a otros a lo largo de los años.

**Agregue pruebas.** Si encontró un error en algún código, probablemente significa que no había una prueba lo bastante buena para ese comportamiento. Agregue una prueba que falle sin su parche y que pase con su parche. Si agrega funcionalidad nueva, asegúrese de tener buena cobertura. Al final, los mantenedores van a ser responsables de los errores de su código, y su trabajo es reducir esa carga lo más posible. A veces pasa que no hay infraestructura de pruebas adecuada para expresar las pruebas que necesita. En ese caso, pregunte a los mantenedores su opinión sobre cómo proceder; con frecuencia aceptarán menos cobertura mientras trabajan en encontrar una solución genérica para probar ese aspecto del código.

**Que cada parche sea un solo cambio atómico.** La definición de "cambio" aquí está abierta a interpretación. Si trabaja a fondo en un proyecto de código abierto y está implementando una funcionalidad grande que toca muchas áreas del código, probablemente debería dividir cada parte de la implementación en un solo parche que se enfoque en un subconjunto del código. Esto funciona mejor si el contexto más amplio de su trabajo es conocido y se le da seguimiento formal; no todos los proyectos tienen esta infraestructura. Me gusta acotar mis parches para reducir al mínimo el contexto que necesita quien revisa. Por ejemplo, al trabajar en una funcionalidad más grande, primero identifiqué una refactorización (bastante grande) que facilitaría implementarla. Envié un parche para ese cambio, y luego otro para la implementación mínima de la funcionalidad.

**Si su cambio atómico sigue siendo grande, divídalo en commits iterativos.** En el último parche de ejemplo, lo dividí en varios commits para que fuera más fácil de revisar y de seguir el razonamiento. Podría haber separado esos commits en pull requests distintos, pero me pareció que se reducía la carga cognitiva (de quienes revisan) cuando todo estaba en un solo pull request al que se podía hacer referencia y sobre el que se podía iterar. Siempre puede dividirlo en solicitudes separadas después si tiene los commits estructurados así.

**Reduzca la refactorización al mínimo.** Quizá le tiente "limpiar" otras áreas del código que no tienen que ver específicamente con su código. Puede ser difícil, pero debe intentar no ceder a esos impulsos. Cualquier refactorización innecesaria, sobre todo si tiene que ver con la legibilidad o el estilo del código, aumenta el trabajo de quien revisa y desvía el mensaje de lo que realmente intenta lograr con su parche. Reduzca la refactorización a lo necesario para que su cambio sea posible. Más adelante, puede volver a hacer la refactorización si quiere. Las solicitudes de parches también son una buena oportunidad para preguntar a los mantenedores qué les parecería esa refactorización en el futuro, y así conseguir apoyo temprano.

**Mantenga la compatibilidad con versiones anteriores.** Los proyectos de código abierto se usan ampliamente y no puede conocer todas las formas en que se usan hoy. Probablemente en algún momento le ha afectado que una biblioteca cambie su comportamiento predeterminado o su API sin subir la versión mayor. Las versiones mayores son pasos grandes para un proyecto de código abierto, y si ata su cambio a una versión con cambios incompatibles, aumentará drásticamente el tiempo hasta que su cambio esté disponible. Por eso, esfuércese por asegurar que lo que haga no rompa el comportamiento existente.

## Paso 4: Haga el otro trabajo

**Escriba buena documentación.** Debe escribir documentación para cualquier capacidad nueva que agregue al proyecto. ¡A veces necesita agregar una sección completamente nueva de documentación! No creo que tenga que argumentar los beneficios de la documentación, ni lo frustrante que puede ser cuando falta. Si esta tarea le resulta especialmente difícil, supongo que los LLM probablemente son bastante buenos para escribir documentación hoy en día, y podrían ser una buena herramienta para resumir cómo funciona una funcionalidad en un formato más fácil de digerir. Yo todavía no lo he probado y sigo escribiendo toda la documentación a mano.

**Los ejemplos también son documentación.** Normalmente, la documentación técnica del código abierto es del tipo "referencia técnica". Sin embargo, ese es solo un tipo de documentación. Los ejemplos agregan un sabor de "cómo hacerlo", y a veces mostrar de verdad es mejor que contar. Si agrega otra funcionalidad al código, debería dar algunos ejemplos de cómo usarla.

## Paso 5: La recta final

**Contacte de forma proactiva a los mantenedores.** Use los canales y contactos que estableció en el paso 2 si es un cambio más grande. Quizá los mantenedores quieran hablar de su cambio formalmente como parte de sus propios procesos, y avisarles que su parche está listo para revisión puede ayudarles a decidir cómo priorizarlo. Para cambios más pequeños normalmente no lo hago, porque creo que es un poco molesto mandarles un aviso a los mantenedores por algo de lo que en esencia ya se enteraron por la propia solicitud del parche.

**Pregunte con amabilidad de vez en cuando para darle visibilidad.** Si me cuesta que alguien le eche un vistazo a una solicitud de parche, normalmente espero una o dos semanas y luego les mando un aviso amable a algunos mantenedores pidiéndoles que por favor le den una mirada al parche, o que me digan si hay algo más que debería hacer. Si eso no funciona la primera vez, lo vuelvo a hacer como a la semana. Si pasa un mes o algo así, me pongo más creativo y veo si puedo contactarlos por otro canal social público adecuado. Sea siempre amable, y definitivamente nunca insistente; aunque crea que está ayudando al proyecto, también está tomando tiempo y atención de los mantenedores.

**En cuanto tenga la atención de los mantenedores, póngase en acción.** Sobre todo en solicitudes grandes, si recibe una primera revisión de su código, intente responder a la retroalimentación en más o menos un día. Así la conversación del parche se mantiene fresca para todos. El mantenedor acaba de dedicar tiempo a construir contexto sobre su trabajo al revisar su código, y en mi experiencia aprecian un seguimiento rápido de los comentarios. Puede ser difícil de equilibrar según sus propios compromisos de trabajo. Intento fijar la expectativa de que, cuando un parche está en las etapas finales, debo tener algo de tiempo de trabajo apartado como margen.

## Paso 6: Cierre bien

**Si llegó hasta aquí, ¡su parche fue aceptado!** Siempre hay una gran sensación (¿de alivio?) cuando ve que la fusión se completó con éxito. Esto no siempre pasa: tengo algunos pull requests que llevan años ahí acumulando a cuentagotas tristes comentarios de "+1". Como colaborador pragmático, no es tan grave, porque normalmente indica que el código evoluciona poco y, por lo tanto, no es mucho trabajo mantener su propio fork.

**Agradezca a los mantenedores que revisaron su código.** Ser mantenedor muchas veces es una labor ingrata, así que un agradecimiento sincero rinde mucho. Con frecuencia aprendo muchísimo de las revisiones de código con mantenedores de código abierto, y lo veo como un regalo. Puede simplemente dejar un agradecimiento en la conversación del parche, o contactarlos directamente, lo que parezca más adecuado según su comunicación previa con ellos.

**Reduzca su factor autobús.** ¿Empezó a trabajar en un conjunto más largo de funcionalidades relacionadas? Si es así, asegúrese de documentar claramente en algún lugar cuáles son los siguientes pasos del trabajo. Pueden pasar muchas cosas. Podría involucrarse en otros compromisos de trabajo que acaparen toda su atención, podrían despedirlo, su empresa podría dejar de usar por completo el software que parcheó. Aun así, alguien podría querer venir después a terminar lo que empezó. Debería poder hacerlo sin que usted participe.

**Traiga sus parches de vuelta a casa.** Si ha estado trabajando en un fork privado del código, esfuércese por incorporar sus cambios de vuelta en su fork. ¡Quizá incluso haya hecho posible dejar de usar su fork por completo!
