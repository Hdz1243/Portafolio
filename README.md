# Portafolio — Emiliano Hernández Barranco

Sitio web personal y portafolio técnico de **Emiliano Hernández Barranco**, estudiante de **Ingeniería en Inteligencia Artificial** en la Universidad Iberoamericana (IBERO CDMX), integrante del **Semillero Ibero** (IA y Cloud/Datos) y participante en olimpiadas nacionales e internacionales de matemáticas (OMMEB, IMC, OMM e IMO).

**Sitio publicado:** [https://hdz1243.github.io/Portafolio/](https://hdz1243.github.io/Portafolio/)

---

## Secciones del Portafolio

- **Inicio (`index.md`):** Panel Bento en modo oscuro con presentación, logros destacados y selector interactivo de proyectos por semestre (`01`–`08`).
- **Proyectos por semestre (`01-proyectos.md`):** Documentación técnica, algoritmos y código fuente organizados a lo largo de los **8 semestres** de la licenciatura:
  - **Primer Semestre (Completado):** *Pensamiento de Ingeniería* (Simulación Monte Carlo en Python), *Fundamentos de Programación* (Simulador de tarjetas de crédito en C) y *Matemáticas Discretas* (Rutas óptimas del Metro CDMX con MDP en Python/NetworkX).
  - **Segundo Semestre (En curso):** Espacio activo para los desarrollos de la etapa actual.
  - **Semestres 3–8:** Estructura preparada para futuras asignaturas.
- **Acreditaciones (`02-acreditaciones.md`):** Certificaciones técnicas y constancias verificadas, incluyendo **Akamai Networking Fundamentals** (Coursera) con visor PDF integrado.
- **Competencias (`03-competencias.md`):** Reconocimientos en el **Hackathon de IA para el Bien Común** (3.er lugar por equipos con **Tlalli**) y trayectoria en **Olimpiadas de Matemáticas**.
- **Misceláneo (`03-miscelanea.md`):** Archivo de artículos técnicos, ensayos académicos, trabajos meritorios y proyectos interdisciplinarios.

---

## Arquitectura Técnica

Este portafolio funciona con un tema **Jekyll personalizado** (sin dependencias de temas remotos) desplegado directamente en **GitHub Pages**:

- **Diseño:** Dark Technical Bento Grid (`#0E1014` / `#161920` con acento IBERO Crimson `#E00034`) y resaltado de sintaxis GitHub-Dark (Rouge).
- **Interactividad sin dependencias:** Selector de semestres `01`–`08`, búsqueda rápida (`Ctrl+K` / `Cmd+K`) alimentada por `search.json`, botones de copiado de código y navegación responsiva.
- **Estructura principal:**
  - `_layouts/` y `_includes/`: Plantillas base, barra de navegación, migas de pan y pie de página.
  - `assets/css/main.css` y `assets/js/main.js`: Sistema de diseño e interactividad.
  - `assets/files/` y `assets/img/`: Certificados PDF, comprobantes y recursos visuales.
  - `*.md`: Contenido del portafolio en Markdown + Liquid.

---

## Contacto

- **Correo:** [emibarrancoh@gmail.com](mailto:emibarrancoh@gmail.com)
- **GitHub:** [Hdz1243](https://github.com/Hdz1243)
- **LinkedIn:** [Emiliano Hernández Barranco](https://www.linkedin.com/in/emiliano-hern%C3%A1ndez-barranco-64753b437/)
