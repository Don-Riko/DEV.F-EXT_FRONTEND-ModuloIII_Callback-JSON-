// src/ui.js
// -----------------------------------------------------------------------------
// CAPA DE INTERACCIÓN WEB (navegador)
// Conecta el DOM con la lógica de biblioteca.js. Es la contraparte web de
// `app.js`. Reutiliza el MISMO módulo (callbacks + JSON) para consultar,
// agregar y actualizar la disponibilidad de los libros.
// -----------------------------------------------------------------------------

import {
  consultarLibros,
  agregarLibro,
  actualizarDisponibilidad,
} from "./biblioteca.js";

// Referencias al DOM.
const form = document.getElementById("form-libro");
const inputTitulo = document.getElementById("titulo");
const inputAutor = document.getElementById("autor");
const inputGenero = document.getElementById("genero");
const selectDisponible = document.getElementById("disponible");
const msg = document.getElementById("msg");
const lista = document.getElementById("lista");
const inputBusqueda = document.getElementById("busqueda");
const selectFiltro = document.getElementById("filtro");
const jsonPre = document.getElementById("json");

// Copia local de los libros (se refresca desde el módulo tras cada operación).
let librosActuales = [];

// Escapa texto para evitar inyección de HTML.
const escapar = (texto) =>
  String(texto).replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
  );

const mostrarMensaje = (texto, tipo) => {
  msg.className = `msg ${tipo}`;
  msg.textContent = texto;
};

// Aplica búsqueda + filtro sobre la copia local y dibuja la lista.
const render = () => {
  const termino = inputBusqueda.value.trim().toLowerCase();
  const filtro = selectFiltro.value;

  const visibles = librosActuales.filter((libro) => {
    const coincideTexto =
      libro.titulo.toLowerCase().includes(termino) ||
      libro.autor.toLowerCase().includes(termino);
    const coincideFiltro =
      filtro === "todos" ||
      (filtro === "disponible" && libro.disponible) ||
      (filtro === "prestado" && !libro.disponible);
    return coincideTexto && coincideFiltro;
  });

  if (visibles.length === 0) {
    lista.innerHTML = '<p class="vacio">No hay libros que coincidan.</p>';
  } else {
    lista.innerHTML = visibles
      .map((libro) => {
        const disp = libro.disponible;
        return `
          <li class="libro ${disp ? "" : "prestado"}">
            <div class="libro-info">
              <div class="titulo">${escapar(libro.titulo)}</div>
              <div class="meta">✍️ ${escapar(libro.autor)} · 🏷️ ${escapar(libro.genero)}</div>
            </div>
            <div class="libro-derecha">
              <span class="estado ${disp ? "disp" : "prest"}">${disp ? "Disponible" : "Prestado"}</span>
              <button class="btn-toggle" data-titulo="${escapar(libro.titulo)}" data-nuevo="${!disp}">
                ${disp ? "Prestar" : "Devolver"}
              </button>
            </div>
          </li>`;
      })
      .join("");
  }

  // Vista del JSON almacenado.
  jsonPre.textContent = JSON.stringify({ libros: librosActuales }, null, 2);
};

// Refresca la copia local consultando el módulo (lectura con callback).
const refrescar = () => {
  lista.innerHTML = '<p class="cargando">⏳ Cargando inventario...</p>';
  consultarLibros((libros) => {
    librosActuales = libros;
    render();
  });
};

// Agregar libro.
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  mostrarMensaje("⏳ Guardando...", "");

  agregarLibro(
    {
      titulo: inputTitulo.value,
      autor: inputAutor.value,
      genero: inputGenero.value,
      disponible: selectDisponible.value === "true",
    },
    (res) => {
      mostrarMensaje(res.mensaje, res.ok ? "ok" : "error");
      if (res.ok) {
        librosActuales = res.libros;
        render();
        form.reset();
        selectDisponible.value = "true";
        inputTitulo.focus();
      }
    }
  );
});

// Cambiar disponibilidad (delegación de eventos).
lista.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".btn-toggle");
  if (!boton) return;

  const titulo = boton.dataset.titulo;
  const nuevoEstado = boton.dataset.nuevo === "true";
  boton.disabled = true;
  boton.textContent = "⏳...";

  actualizarDisponibilidad(titulo, nuevoEstado, (res) => {
    mostrarMensaje(res.mensaje, res.ok ? "ok" : "error");
    if (res.ok) {
      librosActuales = res.libros;
    }
    render();
  });
});

// Búsqueda y filtro (sobre la copia local, sin recargar).
inputBusqueda.addEventListener("input", render);
selectFiltro.addEventListener("change", render);

// Carga inicial.
refrescar();
