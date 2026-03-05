# 🧪Actividad: API REST #1 - Rick and Morty (Primeros 10 personajes)

Este proyecto permite practicar el consumo de API REST con `fetch`.Permite visualizar  de personajes, agruparlos  por su especie y consultas fichas individuales.

## 🚀 Características

  1) **consumo de API:**  Obtener lista de los 10 primeros personajes mediante peticiones asíncronas(`fetch`).
  2) **Agrupación de datos:** Agrupar personajes   por especie en lista ordenada
  3) **Interfaz Dinámica:** Crear ficha individual de un personaje con imagen , nombre y especie.

## 🚀 Optimización (cache)
- La app hace `fetch` solo la primera vez.
- Desde la segunda vez, usa los datos guardados en memoria (variable global).

> Tip: mira la consola (F12) para ver mensajes:
> - "Llamando a la API por primera vez..."
> - "Usando datos desde caché..."

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Estructura semántica del sitio.
* **CSS3:** Diseño responsivo y sistema de rejilla (Grid) para las fichas.
* **JavaScript (ES6+):** Lógica de programación, manipulación del DOM y manejo de promesas/asincronía.

## ⚙️ Instrucciones de Uso
1. Abre `index.html` en el navegador
2. Presiona el botón:
   ** "Obtener 10 personajes"**  para iniciar carga inicial (veras el mensaje en la consola del navegador).
3. Utiliza el resto de los botones para ver la información procesada localmente.

## 🧠 Qué aprende el estudiante
- `fetch` + `await` para consumir API REST
- renderizado en DOM (crear elementos desde JS)
- agrupación usando `reduce`
- optimización con cache en memoria