# Las leyes no escritas de la ingeniería en Stedi

Este documento recoge los pilares de la cultura de ingeniería de Stedi. Como resultado de seguir este marco, el desarrollo de producto a veces puede detenerse en seco. El trabajo en sí puede ser tedioso y frustrante. El avance puede tardar muchas veces más de lo que tardaría con otros métodos.

Este impacto es de corto plazo, insignificante y, en última instancia, irrelevante. El marco está alineado con nuestras ambiciones de largo plazo; nada es más importante que mantener un estándar alto en estas dimensiones.

Esa es la diferencia entre principios y preferencias: los principios son lo que haces sin importar el costo; todo lo demás es solo una preferencia.

### Convicciones clave

* Reduce al mínimo el trabajo operativo pesado a largo plazo.

* Elimina el desperdicio.

### Prácticas

Las siguientes prácticas representan la expectativa mínima para todos los equipos:

* La seguridad es el trabajo cero.

  * No hay nada más importante que proteger nuestros sistemas.

* Da prioridad a las guardias.

  * Implementa alertas y alarmas completas y pragmáticas.

  * Se espera que el nivel base de alertas y alarmas sea cero.

  * Da prioridad al trabajo para mitigar las causas de los avisos por encima de todo, excepto la seguridad.

* Define toda la infraestructura como código.

  * Define toda la infraestructura de producción como código, desde los pipelines de compilación y despliegue hasta los tableros operativos.

  * Automatiza las actualizaciones de dependencias y los despliegues a producción.

  * Mantén todas las dependencias actualizadas en todos los repositorios no archivados.

  * Las dependencias se pueden actualizar de forma individual o en lotes, en tiempo real o con cierto retraso (por seguridad o conveniencia), pero el proceso debe estar automatizado.

* Investiga las métricas del servicio, los tiempos de compilación y los costos de infraestructura.

  * Revisa las métricas del servicio, los tiempos de compilación y los costos de infraestructura (tanto por solicitud como el gasto total).

  * El objetivo no es reducir estrictamente estas métricas mediante una inversión ilimitada con rendimientos decrecientes, sino sacar a la luz fallas de configuración o implementación que causan desperdicio innecesario.

* Adelanta el dolor.

  * Cuando el futuro de un servicio está asegurado (es decir, cuando alcanza o pronto alcanzará la disponibilidad general, GA), adelanta los problemas técnicos que se vuelven más difíciles con el tiempo (p. ej., cambios incompatibles con versiones anteriores; deficiencias importantes de arquitectura).

### Prácticas para las prácticas

El "mejor esfuerzo" no sirve: si el "mejor esfuerzo" bastara, ¡todo ya estaría en su lugar!

En cambio, implementa mecanismos de mejora continua; en general, controles preventivos y/o controles de detección siempre que sea posible, con un proceso de análisis de causa raíz para cualquier excepción.

## Selección de componentes

En la lucha contra la entropía, usamos el siguiente marco de priorización para los tipos de componentes:

* Primitivas administradas, "serverless".

  * Usa primitivas administradas, serverless (definidas como "precio según el uso, con poca o ninguna planificación de capacidad"), siempre que sea posible, incluso a costa de funcionalidad.

  * Dentro de esas opciones de servicios administrados, usa la primitiva de nivel más alto que se ajuste a un caso de uso dado.

* Bibliotecas de código abierto y estándares abiertos.

  * Cuando no se encuentre un servicio administrado adecuado, usa bibliotecas de código abierto y adopta estándares abiertos siempre que sea posible.

* Nuestro propio código y formatos.

  * Cuando se hayan agotado todas las demás opciones, constrúyelo nosotros mismos.

### Marco de selección de fuentes de componentes

* Optimiza para un conjunto cohesivo de componentes en vez de elegir las mejores opciones de cada categoría, incluso cuando existan alternativas más atractivas o populares.

* Al elegir un conjunto de componentes, invierte en ecosistemas que crecen de forma continua, construidos por organizaciones de alta velocidad que están alineadas filosóficamente con Stedi. Los ecosistemas actuales incluyen AWS (infraestructura) y GitHub (control de código fuente, compilación y despliegue).

* Introduce ecosistemas nuevos en un límite claro (p. ej., GitHub para el control de código fuente, la compilación y el despliegue del código; AWS para ejecutar el código), no en medio de un sistema. Por ejemplo, no usaríamos una base de datos alojada en PlanetScale en un backend que por lo demás es todo AWS.

## Refactorizaciones

Con frecuencia identificamos formas más adecuadas de construir algo (es decir, más adecuadas según el marco anterior) después de haber empezado, o después de haber terminado. Por ejemplo, podríamos empezar escribiendo nuestro propio código, para luego darnos cuenta de que lo que escribimos se parece a alguna biblioteca de código abierto.

Cuando la refactorización:

* se vuelva más fácil con el tiempo, esperaremos hasta que se vuelva más fácil.

* se vuelva más difícil con el tiempo, la haremos sin demora.

En general, el marco al considerar una refactorización es preguntar: si empezáramos de nuevo hoy sabiendo todo lo que sabemos ahora, ¿lo construiríamos de esta nueva forma que estamos considerando? Si la respuesta es sí, ¿se volverá más fácil o más difícil con el tiempo? Si lo construirías de la nueva forma y se volverá más difícil con el tiempo, hazlo ahora.

Dicho esto, las migraciones laterales a gran escala (mover las cosas tal cual, con un resultado funcionalmente equivalente para el cliente) son extremadamente costosas. Intentamos evitarlas cuando es posible.


## Comunicación


### Hablar de las concesiones

Como todos los enfoques para construir software, el enfoque de Stedi conlleva muchas concesiones, entre ellas, aunque sin duda no se limitan a estas:

* Los servicios administrados, las bibliotecas de código abierto y los estándares abiertos suelen tener curvas de aprendizaje pronunciadas y mala documentación; con frecuencia son inflexibles y les falta funcionalidad.

* Los servicios administrados son más difíciles de probar, más lentos para iterar y más difíciles de diagnosticar; son caros y tienen hojas de ruta impredecibles.

* Mantener la infraestructura como código es tedioso y doloroso.

* Las actualizaciones automáticas de dependencias distraen y son propensas a errores.

Estas mismas concesiones van a aparecer una y otra vez; enumerarlas en cada ocasión distrae y desmoraliza. En cambio, enfoca las conversaciones en la mitigación. Por ejemplo:

* "Como este servicio administrado va a ser difícil de probar con pruebas unitarias, armemos un plan para poder lanzar con confianza."

* "Como el ciclo de retroalimentación del despliegue en la nube es más lento que el desarrollo local, deberíamos invertir en herramientas que lo aceleren."

* "La documentación de esta biblioteca de AWS es escasa y está desactualizada, así que asegurémonos de contribuir pronto y seguido antes de perder el contexto."

* "Este servicio de AWS no admite esta función que vamos a querer más adelante, así que programemos una reunión con el PM de AWS para ver si está en su hoja de ruta antes de construirla nosotros."

### Hablar de los obstáculos

La tecnología evoluciona rápido. Todas las funciones y capacidades que usamos hoy no existían en algún momento; las funciones y capacidades que no existen hoy podrían existir mañana. Y lo más importante: las funciones y capacidades que crees que no existen hoy quizá ya existan.

Cuando te topes con un obstáculo o un aparente callejón sin salida (por ejemplo, cuando parezca que cierto servicio administrado o biblioteca no puede hacer algo), distingue entre cuándo has determinado de forma definitiva que algo no es compatible y cuándo has agotado las ideas que se te ocurrieron pero no has demostrado de forma definitiva que no sea posible.

En otras palabras: "la ausencia de evidencia" no es "evidencia de ausencia". Las falsas conclusiones de imposibilidad nos salen extremadamente caras, sobre todo porque la falsa conclusión en un rincón de Stedi se propaga a todo Stedi.

Algo es definitivo cuando puedes dar un enlace a la documentación de origen que confirme que no es posible.

* Aceptable: "Una Lambda no puede ejecutarse más de 15 minutos; consulta la documentación: tiempo de espera de la función – 900 segundos (15 minutos)."

* Inaceptable: "X-Ray no admite trazas entre cuentas [sin cita]."

Cuando has probado varias cosas pero no has logrado que funcione, eso no es definitivo.

* Aceptable: "No he logrado restringir este recurso de AWS mediante un rol con alcance de inquilino. Esto es lo que he probado…"

* Inaceptable: "El acceso de IAM con alcance de inquilino no va a funcionar para esto."

Si has probado varias cosas y no has logrado que algo funcione, publícalo en algún lugar: "No he logrado que esto funcione, y se me están acabando las ideas/el tiempo. Esto es lo que he probado…" La forma más rápida de perder credibilidad aquí es proclamar de forma falsa y categórica que algo no es posible sin haber hecho el trabajo que lo respalde.

Por otro lado, si ves que algo se declara imposible sin documentación que lo respalde, pide la documentación. Si ves que esto pasa y no pides el trabajo que lo respalde, has bajado nuestro estándar de rigor técnico.

### Comunicación escrita

Nuestro estándar de "pon por escrito las cosas importantes" no significa "registra las acciones que ya se tomaron".

La función más importante de la escritura es ser una herramienta para pensar. De ahí se sigue que escribir casi siempre debe preceder a la acción, sobre todo en el desarrollo de software.

Paul Graham lo explicó muy bien en un ensayo del que tomé los siguientes fragmentos:

"Escribir sobre algo, incluso algo que conoces bien, normalmente te muestra que no lo conocías tan bien como creías. Poner las ideas en palabras es una prueba severa.

Una vez que publicas algo, la convención es que lo que escribiste es lo que pensabas antes de escribirlo. Esas eran tus ideas, y ahora las has expresado. Pero sabes que eso no es cierto.

No es solo tener que comprometer tus ideas con palabras específicas lo que hace que escribir sea tan exigente. La verdadera prueba es leer lo que escribiste. Tienes que fingir que eres un lector neutral que no sabe nada de lo que hay en tu cabeza, solo lo que escribiste.

Quizá existan personas cuyos pensamientos están tan perfectamente formados que simplemente fluyen directo a las palabras. Pero nunca he conocido a nadie que pueda hacerlo, y si conociera a alguien que dijera que puede, me parecería evidencia de sus limitaciones más que de su capacidad. De hecho, es un cliché de las películas: el tipo que dice tener un plan para hacer algo difícil, y que cuando le preguntan más, se toca la cabeza y dice 'Todo está aquí'. Todos los que ven la película saben lo que eso significa. En el mejor de los casos, el plan es vago e incompleto. Muy probablemente hay una falla sin descubrir que lo invalida por completo.

En dominios definidos con precisión es posible formar ideas completas en la cabeza. La gente puede jugar ajedrez mentalmente, por ejemplo. Y los matemáticos pueden hacer cierta cantidad de matemáticas mentalmente, aunque no parecen sentirse seguros de una demostración de cierta longitud hasta que la escriben. Pero esto solo parece posible con ideas que se pueden expresar en un lenguaje formal.

La razón por la que he dedicado tanto tiempo a establecer este punto más bien obvio es que lleva a otro que a mucha gente le parecerá impactante. Si poner tus ideas por escrito siempre las vuelve más precisas y más completas, entonces nadie que no haya escrito sobre un tema tiene ideas totalmente formadas sobre él. Y alguien que nunca escribe no tiene ideas totalmente formadas sobre nada que no sea trivial.

A ellos les parece que sí, sobre todo si no tienen la costumbre de examinar críticamente su propio pensamiento. Las ideas pueden sentirse completas. Solo cuando intentas ponerlas en palabras descubres que no lo están. Así que si nunca sometes tus ideas a esa prueba, no solo nunca tendrás ideas totalmente formadas, sino que tampoco te darás cuenta.

Poner las ideas en palabras desde luego no garantiza que sean correctas. Ni de lejos. Pero aunque no es una condición suficiente, sí es una condición necesaria."

Escribir un documento no es un gesto de trámite, y pedirle a alguien un documento sobre algo no es un castigo ni un mecanismo de control. Escribir un documento es una forma de:

* sacar a la luz los requisitos y los supuestos, y

* impulsar la claridad del razonamiento que se deriva de esos requisitos y supuestos.

Sin este paso, nuestro software tiene pocas esperanzas de dar los resultados que queremos a largo plazo.

Ten en cuenta que un documento no tiene que ser necesariamente en prosa; en algunos casos, el formato adecuado puede ser una especificación de API propuesta con listas de restricciones, principios o requisitos. El objetivo de un documento es concretar tu pensamiento y compartirlo con los demás.

Como reflexión final, aquí no todos tienen que escribir documentos. Algunas personas solo quieren ejecutar, y también hay mucho espacio para eso; pero si solo quieres ejecutar, estarás ejecutando el plan, la arquitectura o la implementación descritos en el documento de otra persona. Nuestro dominio es demasiado complejo y nuestras ambiciones demasiado grandes para construir software a la ligera.
