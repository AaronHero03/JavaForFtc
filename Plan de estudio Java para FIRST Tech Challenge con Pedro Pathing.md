# Plan de estudio: Java para FIRST Tech Challenge con Pedro Pathing

**Modalidad:** Curso intensivo · **Duración:** 24 horas (4 sesiones de 6 horas) · **IDE:** Android Studio · **Versión objetivo:** Pedro Pathing 3.0.x

## Objetivo y enfoque pedagógico

El curso busca que los estudiantes **entiendan cada concepto y lo apliquen al menos una vez**, no que dominen cada detalle de memoria. **Todo el curso se desarrolla en Android Studio** desde el primer día, de modo que los estudiantes trabajen siempre en el mismo entorno que usarán en competencia. Para reducir la frustración con el hardware y construir una base sólida de ingeniería de software, el programa se divide en dos fases:

1. **Fase 1 (Sesiones 1 y 2):** Toda la lógica se programa y prueba en **Java puro en consola desde Android Studio**, utilizando mecanismos y motores simulados.
2. **Fase 2 (Sesiones 3 y 4):** Esa misma arquitectura se compila y despliega desde **Android Studio** al **robot real** con el FTC SDK y Pedro Pathing 3.0.x; los conceptos se reutilizan tal cual y solo cambia de dónde provienen las lecturas y hacia dónde van los comandos.

### Prerrequisitos recomendados
- Nociones básicas de uso de computadora y lógica general (no se requiere experiencia previa en Java ni en robótica; la Sesión 1 nivela los fundamentos).
- Computadora con Android Studio instalado (o permisos para instalarlo), Git y JDK configurado.

---

## Mapa general del curso

| Sesión | Fase | Temas principales | Práctica / Entregable |
| ------ | ---- | ----------------- | --------------------- |
| **1** | Fase 1 (Sin hardware) | Entorno, repaso profundo de Java y POO | Clases `Pose`, `MotorSimulado`, interfaz `Mecanismo`, enum `PosicionElevador` y simulación en consola |
| **2** | Fase 1 (Sin hardware) | FSM, control PIDF y arquitectura de subsistemas | Robot simulado en consola: `Elevador` con PIDF propio y `Garra` con FSM orquestados por la clase `Robot` |
| **3** | Fase 2 (Con hardware) | FTC SDK, bulk reads y subsistemas reales | `TeleOp` con la clase `Robot` real, bulk reads activos, elevador/brazo afinado y medición de `loop time` |
| **4** | Fase 2 (Con hardware) | Pedro Pathing 3.0.x y autónomo completo | Proyecto final: autónomo con FSM que anote puntos de forma consistente para ambas alianzas |

---

## Fase 1: Lógica y estructura (sin hardware)

Todo se programa y prueba en consola dentro de **Android Studio**, con mecanismos simulados. El foco está en escribir código limpio, modular y no bloqueante.

---

### Sesión 1: Repaso profundo de Java y Programación Orientada a Objetos (6 h)

**Objetivo de la sesión:** Nivelar los fundamentos de programación en Java, configurar el entorno de trabajo del equipo y construir la mentalidad orientada a objetos que exige una base de código de FTC mantenible.

#### Bloque 1.1 · Entorno de desarrollo y flujo de trabajo (45 min)
- **Android Studio:** Recorrido por la interfaz, estructura de un proyecto FTC (`FtcRobotController` vs. `TeamCode`), compilación con Gradle y cómo ejecutar clases de Java puro con método `main` para practicar sin robot.
- **Quickstart de Pedro Pathing:** Clonación del repositorio base, revisión de carpetas clave (constantes, tuners, OpModes) y verificación de que el proyecto sincroniza correctamente.
- **Git esencial para equipos:** Concepto de repositorio local y remoto; flujo diario (`git status`, `git pull`, `git checkout -b`, `git add`, `git commit`, `git push`). Buenas prácticas para no sobrescribir el trabajo de compañeros y cómo escribir mensajes de commit claros.

#### Bloque 1.2 · Repaso profundo de fundamentos de Java (1 h 30 min)
- **Variables, tipos de datos y constantes:**
  - Tipos primitivos más usados en robótica: `int` y `long` (ticks de encoder, marcas de tiempo en nanosegundos), `double` (potencias de `-1.0` a `1.0`, coordenadas, ángulos, ganancias PID), `boolean` (sensores de tope, botones del gamepad).
  - Tipo referencia `String` y formateo básico para telemetría (`String.format`).
  - Constantes con `final` y `static final`: por qué eliminar "números mágicos" del código.
  - Conversión de tipos (*casting*) implícita y explícita (ej. división entera `1 / 2 == 0` vs. `1.0 / 2 == 0.5`).
- **Operadores y utilidades matemáticas:**
  - Aritméticos, relacionales y lógicos (`&&`, `||`, `!`) con evaluación en cortocircuito.
  - Funciones de `Math` frecuentes en FTC: `Math.abs`, `Math.max`, `Math.min` (para saturar o hacer *clamp* de potencias), `Math.hypot`, `Math.toRadians`, `Math.toDegrees`, `Math.sin` / `Math.cos`.
- **Estructuras de control (condicionales):**
  - `if`, `else if`, `else` y operador ternario (`condicion ? a : b`) para asignaciones cortas.
  - `switch` (clásico con `break` y expresión `switch` moderna) y por qué es ideal para despachar estados o modos de operación.
  - Legibilidad: uso de *guard clauses* (retornos tempranos) para evitar condicionales excesivamente anidados.
- **Ciclos y control de flujo:**
  - `for` clásico, `for-each` (para recorrer listas de subsistemas), `while` y `do-while`; uso controlado de `break` y `continue`.
  - **Advertencia temprana para robótica:** diferencia entre un ciclo de simulación en consola y el ciclo de vida de un robot; por qué un `while` bloqueante congela el control del robot.
- **Métodos y alcance (scope):**
  - Anatomía de un método: modificador de acceso, tipo de retorno (`void` o valor), nombre, parámetros.
  - Sobrecarga de métodos (*overloading*): mismo nombre con distinta lista de parámetros (ej. `mover(double potencia)` vs. `mover(PosicionElevador pos)`).
  - Alcance de variables (locales vs. atributos de clase) y paso por valor en Java (cómo se comportan primitivos vs. referencias a objetos al pasarlos a un método).
- **Colecciones básicas:**
  - Arreglos (`double[]`) vs. `ArrayList<T>`: cuándo usar cada uno (agregar, recorrer, consultar tamaño).

#### Bloque 1.3 · Fundamentos de POO: Clases, Objetos y Encapsulamiento (1 h 30 min)
- **Modelado orientado a objetos:**
  - Clase como plano o molde vs. objeto como instancia concreta en memoria (operador `new`).
  - Separación entre **estado** (atributos) y **comportamiento** (métodos).
  - Uso de la referencia `this` para desambiguar atributos y parámetros.
  - Miembros de instancia vs. miembros `static` (ej. cada motor tiene su propia posición, pero el límite máximo físico del elevador puede ser una constante `static final`).
- **Constructores:**
  - Constructor por defecto, constructores parametrizados y sobrecarga de constructores.
  - Inicialización consistente: garantizar que ningún objeto nazca en un estado inválido.
- **Encapsulamiento:**
  - Modificadores de acceso (`private`, `public`, `protected`) y principio de ocultamiento de información.
  - Por qué los atributos deben ser `private` y modificarse mediante métodos que validen reglas de negocio (ej. `setPower(double potencia)` que restringe automáticamente el valor al rango `[-1.0, 1.0]`).
  - Uso responsable de getters y setters: exponer acciones con significado (`subir()`, `detener()`) en lugar de solo leer y escribir campos crudos.
- **Métodos útiles de `Object`:**
  - Sobreescritura de `toString()` para imprimir el estado de un objeto en consola o en la telemetría de la Driver Station.
  - Noción de igualdad de referencias (`==`) vs. igualdad de contenido (`equals()`).

#### Bloque 1.4 · POO aplicada a robótica: Composición, Herencia, Interfaces, Polimorfismo y Enums (1 h 15 min)
- **Composición ("tiene un") vs. Herencia ("es un"):**
  - Por qué la arquitectura de un robot se basa principalmente en **composición**: un `Robot` *tiene un* `Elevador` y una `Garra`; un `Elevador` *tiene un* `MotorSimulado`.
- **Herencia:**
  - Palabras clave `extends` y `super`; reutilización de lógica base y sobreescritura de métodos con `@Override`.
  - Clases abstractas (`abstract`): definir estructura común con algunos métodos ya implementados y otros pendientes para las subclases (ejemplo directo en FTC: heredar de `OpMode` o `LinearOpMode`).
- **Interfaces:**
  - Palabra clave `implements`: definir un **contrato** de comportamiento sin imponer una jerarquía de clases (ej. interfaz `Mecanismo` que obliga a implementar `actualizar(double dt)` y `detener()`).
  - Cuándo elegir una interfaz frente a una clase abstracta.
- **Polimorfismo:**
  - Tratar objetos de distintas clases bajo un mismo tipo de interfaz o clase padre.
  - Aplicación práctica: guardar todos los subsistemas en una `List<Mecanismo>` y actualizarlos todos con un solo ciclo `for (Mecanismo m : mecanismos) { m.actualizar(dt); }`.
- **Enums (enumeraciones):**
  - Enums simples para estados o alianzas (`ROJA`, `AZUL`).
  - **Enums con propiedades y constructores:** asociar datos a cada constante (ej. `PosicionElevador` donde `REPOSO`, `BAJO`, `MEDIO` y `ALTO` almacenan su propio valor objetivo en ticks), evitando `if/switch` repetitivos y constantes sueltas.

#### Bloque 1.5 · Práctica guiada e integradora de Sesión 1 (1 h)
Los estudiantes implementarán en un paquete de práctica en Java puro:
1. **Clase `Pose`:** atributos privados `x`, `y`, `heading`; constructor(es); getters; método `distanciaA(Pose otra)`; método `toString()` formateado.
2. **Clase `MotorSimulado`:** atributos privados `potencia`, `posicionTicks`, `invertido`, `velocidadMaxTicksPorSeg`; método `setPower(double)` con *clamp* a `[-1.0, 1.0]`; método `actualizar(double dt)` que integra la posición simulada; getters de posición y potencia.
3. **Interfaz `Mecanismo`:** declara `void actualizar(double dt)`, `void detener()` y `String obtenerEstado()`.
4. **Enum `PosicionElevador`:** constantes (`REPOSO(0)`, `BAJO(300)`, `MEDIO(700)`, `ALTO(1200)`) con atributo `private final int ticksObjetivo` y método `getTicksObjetivo()`.
5. **Clase `Main` de prueba:** crea instancias, las agrupa en una `List<Mecanismo>` (polimorfismo) y ejecuta un ciclo de simulación en consola mostrando la evolución en cada paso.

**Entregable Sesión 1:** Commit en una rama propia de Git con todas las clases compilando sin errores y captura o log de la ejecución en consola.

---

### Sesión 2: FSM, Control PIDF y Arquitectura de Subsistemas (6 h)

**Objetivo de la sesión:** Dominar la programación no bloqueante, diseñar máquinas de estados finitos, implementar un controlador PIDF desde cero y estructurar un robot completo en subsistemas desacoplados.

#### Bloque 2.1 · Código no bloqueante y Máquinas de Estados Finitos (1 h 45 min)
- **Bloqueante vs. no bloqueante:**
  - Por qué `Thread.sleep()` o ciclos `while (!llego)` impiden mover dos mecanismos a la vez y bloquean la respuesta al conductor.
  - Patrón de ciclo continuo: en cada iteración se leen entradas, se evalúa el estado actual, se calculan salidas y se retorna de inmediato.
- **Temporizadores no bloqueantes:**
  - Medición de tiempo transcurrido mediante marcas de tiempo (`System.nanoTime()` en consola, equivalente a `ElapsedTime` en FTC) para ejecutar esperas sin pausar el programa.
- **Diseño de una FSM:**
  - Componentes: `enum` de estados, variable de estado actual, condiciones de transición (tiempo, sensor, posición, comando del usuario) y acciones asociadas a cada estado.
  - **Regla del curso:** dibujar siempre el **diagrama de estados** (estados, transiciones y condiciones) antes de escribir la primera línea de código.
  - Estructura en código mediante `switch (estadoActual)` limpio y predecible.

#### Bloque 2.2 · Control de lazo cerrado: PID y Feedforward (1 h 45 min)
- **Lazo abierto vs. lazo cerrado:** por qué aplicar una potencia fija depende de la batería y la carga, y cómo la retroalimentación corrige desviaciones.
- **Cálculo del error:** `error = objetivo - medicionActual` y cálculo del paso de tiempo `dt` entre iteraciones.
- **Significado físico de cada término:**
  - **P (Proporcional):** responde proporcionalmente a qué tan lejos estamos del objetivo. Demasiado alto genera oscilación; demasiado bajo deja error o respuesta lenta.
  - **I (Integral):** acumula el error en el tiempo para eliminar error estacionario. Riesgo de *integral windup* y cuándo conviene dejarlo en `0`.
  - **D (Derivativo):** reacciona a la tasa de cambio del error para frenar antes de pasarse (*overshoot*) y amortiguar oscilaciones.
  - **F (Feedforward):** compensación predictiva basada en la física del mecanismo (ej. `kG` constante para sostener un elevador vertical contra la gravedad, o `kG * Math.cos(angulo)` para un brazo rotatorio).
- **Detalles prácticos de implementación:**
  - Tolerancia de llegada (`Math.abs(error) <= tolerancia`) para saber cuándo el mecanismo "llegó" al objetivo.
  - Saturación de la salida final al rango `[-1.0, 1.0]` antes de enviarla al motor.
  - Implementación de una clase reutilizable `ControladorPIDF` en Java puro.

#### Bloque 2.3 · Separación de responsabilidades: Subsistemas y clase `Robot` (1 h)
- **Diseño de subsistemas:**
  - Cada subsistema es dueño exclusivo de sus motores, sensores, controlador PIDF o FSM.
  - Expone comandos claros de alto nivel (`irA(PosicionElevador.ALTO)`, `estaEnObjetivo()`, `abrir()`, `cerrar()`) ocultando detalles internos.
- **La clase `Robot` como fachada/orquestador:**
  - Contiene las instancias de todos los subsistemas (composición).
  - Expone un único método `actualizar(double dt)` que actualiza todos los subsistemas en orden consistente.
  - Ventaja estratégica: tanto el futuro `TeleOp` como el `Autónomo` usarán exactamente la misma clase `Robot`.

#### Bloque 2.4 · Práctica integradora de Fase 1 (1 h 30 min)
Construir un robot simulado completo en consola:
1. **Subsistema `Elevador`:** implementa `Mecanismo`, usa `MotorSimulado`, `ControladorPIDF` y `PosicionElevador`; simula una fuerza de gravedad constante para evidenciar el efecto de `kF`.
2. **Subsistema `Garra`:** implementa `Mecanismo`, gobernado por una FSM (`ABIERTA`, `CERRANDO`, `CERRADA`, `ABRIENDO`) con temporizador no bloqueante para simular el tiempo de viaje del servo.
3. **Clase `Robot`:** compone `Elevador` y `Garra`, expone sus acciones y actualiza ambos en un mismo ciclo.
4. **Simulación en consola:** ejecuta una secuencia (ej. cerrar garra → subir elevador a `ALTO` → abrir garra → bajar a `REPOSO`) imprimiendo tiempo, posición, error, potencia y estado de la FSM.

**Entregable Sesión 2 (Proyecto integrador Fase 1):** Diagrama de estados de la `Garra` + repositorio actualizado con la simulación completa funcionando sin código bloqueante.

---

## Fase 2: Integración con hardware

Los conceptos y clases de la Fase 1 se reutilizan tal cual; solo se sustituyen las entradas y salidas simuladas por el hardware real del Control Hub y Pedro Pathing.

---

### Sesión 3: FTC SDK, Lecturas en Masa y Subsistemas Reales (6 h)

**Objetivo de la sesión:** Conectar la arquitectura de software al robot físico, optimizar la velocidad del ciclo principal con bulk reads y afinar un mecanismo real usando herramientas de graficación en tiempo real.

#### Bloque 3.1 · FTC SDK y ciclo de vida del `OpMode` (1 h 15 min)
- **`OpMode` iterativo vs. `LinearOpMode`:**
  - Métodos del ciclo de vida: `init()`, `init_loop()`, `start()`, `loop()`, `stop()`.
  - Por qué el modelo iterativo encaja de forma natural con máquinas de estados, `Robot.update()` y Pedro Pathing.
- **Registro y mapeo de hardware:**
  - Anotaciones `@TeleOp(name = "...")` y `@Autonomous(name = "...")`.
  - Uso de `hardwareMap.get(DcMotorEx.class, "nombre")` y `Servo`, coincidiendo con la configuración de la Driver Station.
- **Telemetría y Gamepad:**
  - Envío ordenado de datos con `telemetry.addData(...)` y `telemetry.update()`.
  - Lectura de joysticks (zona muerta / *deadzone*) y botones; detección de flancos (*rising edge* / *toggle*) para que presionar un botón dispare una sola transición de estado y no decenas por segundo.

#### Bloque 3.2 · Rendimiento del hardware y Bulk Reads (1 h)
- **El cuello de botella del Control Hub:**
  - Cada lectura individual de encoder, sensor o corriente implica una transacción por bus que consume varios milisegundos.
  - Impacto directo de un `loop time` lento en la estabilidad del PIDF y del seguimiento de trayectorias.
- **Implementación de Bulk Caching:**
  - Obtener todos los `LynxModule` desde `hardwareMap.getAll(LynxModule.class)`.
  - Configurar `BulkCachingMode.MANUAL` en la inicialización.
  - Llamar `clearBulkCache()` una sola vez al comienzo de cada iteración en `Robot.update()`.
- **Medición de rendimiento:**
  - Calcular y mostrar en telemetría el `loop time` (ms) y la frecuencia de ciclo (Hz), comparando antes y después de activar bulk reads.

#### Bloque 3.3 · Subsistemas reales, seguridad y herramientas de afinación (1 h 45 min)
- **Adaptación del subsistema `Elevador` / `Brazo`:**
  - Reemplazo de `MotorSimulado` por `DcMotorEx` real.
  - Configuración de `Direction`, `ZeroPowerBehavior.BRAKE` y `RunMode.RUN_WITHOUT_ENCODER` (manteniendo la lectura de `getCurrentPosition()` mientras nuestro `ControladorPIDF` calcula la potencia).
- **Seguridad física y por software:**
  - Límites de software (*soft limits* mínimo y máximo en ticks) para evitar dañar el mecanismo.
  - Estrategia de reinicio a cero (*homing* al encender o con limit switch) y límite de potencia inicial durante pruebas.
- **Panels o FTC Dashboard:**
  - Exposición de constantes (`kP`, `kI`, `kD`, `kF`, `objetivo`) para ajustarlas en vivo sin recompilar.
  - Graficación en tiempo real de `objetivo` vs. `posición actual`, `error` y `potencia`.

#### Bloque 3.4 · Afinación práctica y TeleOp real (2 h)
- **Procedimiento sistemático de tuning PIDF:**
  1. Ajustar `kF` (gravedad) hasta que el mecanismo se sostenga estático en el aire.
  2. Incrementar `kP` hasta lograr una respuesta ágil hacia el objetivo.
  3. Añadir `kD` para eliminar rebote y sobrepaso (*overshoot*).
  4. Evaluar si `kI` es realmente necesario (usualmente `0` si `kF` y `kP` están bien ajustados).
- **Práctica en robot real:**
  - Construir un `TeleOp` que instancie la clase `Robot` real, aplique bulk reads, controle el elevador/brazo con presets del enum `PosicionElevador` y opere la garra con su FSM.

**Entregable Sesión 3:** `TeleOp` funcionando en el robot real con bulk reads activos, mecanismo afinado (con evidencia de respuesta en gráfica) y `loop time` medido en telemetría.

---

### Sesión 4: Pedro Pathing 3.0.x y Autónomo Completo (6 h)

**Objetivo de la sesión:** Calibrar la localización y el seguimiento de trayectorias en Pedro Pathing 3.0.x, diseñar rutas suaves y construir un autónomo basado en FSM listo para competencia en ambas alianzas.

#### Bloque 4.1 · Localización, coordenadas y calibración de Pedro Pathing (1 h 30 min)
- **Localización con goBILDA Pinpoint:**
  - Principio de funcionamiento del odómetro dedicado, conexión I2C, configuración de offsets físicos respecto al centro del robot y sentido de ejes/encóders.
  - Verificación de localización: empujar el robot manualmente en X, Y y rotación y confirmar que las lecturas coinciden con la realidad.
- **Sistema de coordenadas de Pedro Pathing:**
  - Campo estándar de 144 × 144 pulgadas, origen de coordenadas, ejes y orientación (`heading` en radianes).
- **Calibración en Pedro Pathing 3.0.x:**
  - Uso de **AutoTune** para obtener y validar constantes de movimiento (traslación, heading, drive y fuerza centrípeta).
  - Concepto de **Foresight** (anticipación de trayectoria y curvatura) y cómo ajustar la precisión vs. velocidad en curvas.

#### Bloque 4.2 · Trayectorias: `Pose`, `PoseFactory`, Curvas Bézier y `Follower` (1 h 30 min)
- **Puntos y soporte multi-alianza:**
  - Definición de puntos con `Pose` y uso de `PoseFactory` (o utilidades de espejo de la versión vigente) para generar las coordenadas de alianza roja y azul a partir de una sola fuente de verdad.
- **Diseño de rutas:**
  - Diferencia entre líneas rectas y curvas Bézier (puntos de control para esquivar obstáculos y entrar suavemente a zonas de anotación).
  - Prototipado rápido en el [Visualizador de trayectorias](https://visualizer.pedropathing.com) antes de cargar código al robot.
- **`Path`, `PathChain` y control de `heading`:**
  - Encadenamiento de segmentos con `PathChain`.
  - Modos de interpolación de `heading` (lineal, tangencial, constante) según la tarea del mecanismo.
  - Disparo de acciones durante el trayecto (ej. pre-posicionar el elevador antes de llegar al objetivo).
- **Control con `Follower`:**
  - Inicialización de `Follower` y postura inicial (`setStartingPose`), ejecución con `followPath(...)`, consulta de estado (`isBusy()`) y actualización obligatoria (`follower.update()`) en cada ciclo.

#### Bloque 4.3 · FSM de autónomo e integración con TeleOp (1 h)
- **Orquestación en Autónomo:**
  - Diseñar el diagrama de estados completo del autónomo combinando trayectorias de Pedro Pathing con los subsistemas de la clase `Robot`.
  - Ejemplo de flujo: `SALIR_A_ANOTAR` → `POSICIONAR_ELEVADOR` → `SOLTAR_ELEMENTO` → `IR_A_RECOLECTAR` → `RECOGER` → `REGRESAR_A_ANOTAR` → `FIN`.
  - Manejo de condiciones compuestas para transicionar (ej. `!follower.isBusy() && robot.elevador.estaEnObjetivo()`) y temporizadores de seguridad (*timeouts*) para no quedar atascado si un sensor falla.
- **Pedro Pathing en TeleOp (`driveOrHold()`):**
  - Uso de `driveOrHold()` para combinar manejo manual del piloto con retención automática de posición/heading o asistencia de alineación sin pelear contra el `Follower`.

#### Bloque 4.4 · Proyecto final y validación en cancha (2 h)
- Implementación del autónomo completo con selector o variantes para **alianza roja y alianza azul**.
- Pruebas iterativas en cancha: ajuste de puntos de control, tiempos de espera y tolerancias de llegada.
- **Demostración final:** ejecución de 3 corridas consecutivas evaluando consistencia, puntuación y comportamiento seguro.

**Entregable Sesión 4 (Proyecto final):** Autónomo funcional para ambas alianzas + diagrama de estados final + repositorio limpio en Git con las constantes calibradas documentadas.

---

## Evaluación

La calificación del curso se distribuye de la siguiente manera:

| Componente | Peso | Criterios principales |
| ---------- | ---- | --------------------- |
| **Entregables por sesión** (Sesiones 1, 2, 3 y 4) | **40%** (10% c/u) | Cumplimiento de requisitos de cada práctica, código limpio con encapsulamiento y commits ordenados en Git. |
| **Proyecto integrador de Fase 1** (Fin de Sesión 2) | **20%** | Arquitectura por subsistemas funcionando en consola, PIDF propio estable, FSM sin código bloqueante y diagrama de estados coherente con el código. |
| **Proyecto final en el robot** (Fin de Sesión 4) | **40%** | Autónomo funcional que anote puntos de forma repetible en ambas alianzas, integración correcta de Pedro Pathing 3.0.x con `Robot`, bulk reads activos y seguridad en cancha. |

---

## Recomendaciones pedagógicas y técnicas

- **Código no bloqueante desde la Sesión 2:** Prohibir `sleep()` y ciclos `while` de espera dentro de la lógica de mecanismos desde el primer ejercicio de FSM; corregir este hábito temprano evita reescrituras completas en la Fase 2.
- **Diagrama antes de código:** Exigir el diagrama de estados (en papel, pizarrón o digital) antes de programar cualquier FSM, tanto en la Garra simulada como en el Autónomo final.
- **Verificación de API vigente:** Antes de iniciar el curso, confirmar en la documentación y notas de versión de Pedro Pathing 3.0.x los nombres exactos de clases, paquetes y métodos (especialmente `PoseFactory`, `AutoTune`, `Foresight` y `driveOrHold()`), ya que pueden variar entre versiones menores.
- **Seguridad en pruebas con hardware:** En la Sesión 3, limitar inicialmente la potencia máxima de los motores (ej. `0.3`–`0.4`) hasta confirmar dirección de giro, lectura correcta del encoder y límites de software.
- **Respaldo de constantes:** Guardar en Git las constantes afinadas del PIDF y de Pedro Pathing inmediatamente después de cada sesión de tuning exitosa.

---

## Recursos

- [Documentación de Pedro Pathing](https://pedropathing.com) — Guías oficiales de instalación, localización con Pinpoint, tuning y API de trayectorias.
- [Quickstart de Pedro Pathing](https://github.com/Pedro-Pathing/Quickstart) — Plantilla base recomendada para iniciar el proyecto en Android Studio.
- [Visualizador de trayectorias](https://visualizer.pedropathing.com) — Herramienta web para diseñar, validar y generar código de curvas Bézier y `PathChain`.
- [Notas de versión de Pedro Pathing](https://github.com/Pedro-Pathing/PedroPathing/releases) — Referencia para confirmar cambios de API en la rama 3.0.x.
- [Game Manual 0](https://gm0.org) — Referencia técnica de la comunidad FTC sobre bulk reads, control PIDF, arquitectura de software y buenas prácticas.
