
# React Film Detail – Fase 1 (Frontend con API Ghibli)

Práctica técnica del módulo de **Programación** del curso **2DAW-0616**.  
Esta aplicación en **React** muestra un listado de películas del Studio Ghibli y permite ver el detalle de cada una usando rutas dinámicas y peticiones a una API externa.

---

## Objetivos

- Practicar el uso de **React Router** con parámetros dinámicos (`:id`).
- Implementar **hooks personalizados** para obtener y gestionar datos (`useFilms`).
- Usar **fetch** para consumir una API REST (https://ghibliapi.vercel.app/films).
- Controlar los **estados de carga y error**.
- Renderizar información condicionalmente.
- Mejorar la experiencia de usuario con navegación y normalización de datos.

---
## Descripción del componente principal (`FilmDetail.jsx`)

- Lee el parámetro dinámico `:id` de la URL.
- Busca si la película ya está cargada en memoria (gracias al hook `useFilms`).
- Si no la encuentra, realiza una petición `fetch` a la API para obtenerla por ID.
- Muestra distintos estados visuales:
  - Cargando...
  - Error al cargar
  - Detalle de la película encontrada
- Permite volver al listado o regresar a la página anterior.

---

## Tecnologías utilizadas

- **React 18**
- **React Router DOM**
- **Fetch API**
- **Vite** (entorno de desarrollo)
- **JavaScript ES6+**
- **HTML5 / CSS3**

## Importante

Si quieres descargar el proyecto descomprime la carpeta node_modules.zip
