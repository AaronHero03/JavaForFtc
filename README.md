# Curso de Java para FIRST Tech Challenge con Pedro Pathing

Material completo del curso intensivo de programación en Java para **FIRST Tech Challenge (FTC)** usando **Android Studio** y **Pedro Pathing 3.0.x** (4 sesiones de 6 horas · 24 horas totales).

El curso se divide en dos fases:
- **Fase 1 (Sesiones 1 y 2):** Fundamentos de Java, POO, máquinas de estados (FSM), control PIDF y subsistemas probados en consola dentro de Android Studio, sin robot.
- **Fase 2 (Sesiones 3 y 4):** Integración del mismo código en el robot real con FTC SDK, Bulk Reads, tuning en vivo y autónomo completo con Pedro Pathing 3.0.x.

---

## Plan de estudio

Consulta el temario detallado, tiempos por bloque, entregables y criterios de evaluación en:
- [Plan de estudio Java para FIRST Tech Challenge con Pedro Pathing.md](./Plan%20de%20estudio%20Java%20para%20FIRST%20Tech%20Challenge%20con%20Pedro%20Pathing.md)

---

## Presentaciones

Todas las sesiones están disponibles en **versión web interactiva 16:9**, **PDF** y **PowerPoint (`.pptx`) editable**.

Puedes abrir la portada general en [presentaciones/index.html](./presentaciones/index.html) o ir directo a cada sesión:

| Sesión | Tema | Diapositivas | Web | PDF | PowerPoint |
| ------ | ---- | :----------: | --- | --- | ---------- |
| **1** | Repaso de Java y POO | 34 | [sesion-1.html](./presentaciones/sesion-1.html) | [Sesion-1.pdf](./presentaciones/export/pdf/Sesion-1.pdf) | [Sesion-1.pptx](./presentaciones/export/pptx/Sesion-1.pptx) |
| **2** | FSM, Control PIDF y Subsistemas | 31 | [sesion-2.html](./presentaciones/sesion-2.html) | [Sesion-2.pdf](./presentaciones/export/pdf/Sesion-2.pdf) | [Sesion-2.pptx](./presentaciones/export/pptx/Sesion-2.pptx) |
| **3** | FTC SDK, Bulk Reads y Subsistemas Reales | 31 | [sesion-3.html](./presentaciones/sesion-3.html) | [Sesion-3.pdf](./presentaciones/export/pdf/Sesion-3.pdf) | [Sesion-3.pptx](./presentaciones/export/pptx/Sesion-3.pptx) |
| **4** | Pedro Pathing 3.0.x y Autónomo Completo | 31 | [sesion-4.html](./presentaciones/sesion-4.html) | [Sesion-4.pdf](./presentaciones/export/pdf/Sesion-4.pdf) | [Sesion-4.pptx](./presentaciones/export/pptx/Sesion-4.pptx) |

### Atajos en las presentaciones web
Las presentaciones web funcionan 100% sin conexión a internet abriendo el archivo `.html` en cualquier navegador moderno:

- `←` / `→` o `Espacio`: cambiar de diapositiva
- `G`: abrir el índice visual de todas las diapositivas
- `F`: modo pantalla completa (16:9 de borde a borde)
- `T`: alternar **Modo proyector** (fondo oscuro)
- `Ctrl + P`: imprimir o guardar como PDF en 16:9 horizontal

---

## Estructura del repositorio

```text
.
├── README.md
├── Plan de estudio Java para FIRST Tech Challenge con Pedro Pathing.md
└── presentaciones/
    ├── index.html
    ├── sesion-1.html
    ├── sesion-2.html
    ├── sesion-3.html
    ├── sesion-4.html
    ├── assets/
    │   ├── deck.css
    │   └── deck.js
    └── export/
        ├── pdf/
        │   ├── Sesion-1.pdf
        │   ├── Sesion-2.pdf
        │   ├── Sesion-3.pdf
        │   └── Sesion-4.pdf
        └── pptx/
            ├── Sesion-1.pptx
            ├── Sesion-2.pptx
            ├── Sesion-3.pptx
            └── Sesion-4.pptx
```

---

## Requisitos para tomar el curso

- **Android Studio** instalado con JDK configurado.
- **Git** instalado y cuenta de GitHub para entregar prácticas.
- Proyecto base del [Quickstart de Pedro Pathing](https://github.com/Pedro-Pathing/Quickstart).
- Para la Fase 2: robot FTC con Control Hub, al menos un mecanismo con encoder (elevador o brazo) y odometría (goBILDA Pinpoint).

---

## Recursos útiles

- [Documentación oficial de Pedro Pathing](https://pedropathing.com)
- [Quickstart de Pedro Pathing](https://github.com/Pedro-Pathing/Quickstart)
- [Visualizador de trayectorias](https://visualizer.pedropathing.com)
- [Notas de versión de Pedro Pathing](https://github.com/Pedro-Pathing/PedroPathing/releases)
- [Game Manual 0 (gm0)](https://gm0.org)
