// src/biblioteca.js
// -----------------------------------------------------------------------------
// MÓDULO DE DATOS (JSON) + LÓGICA CON CALLBACKS
// Gestiona el inventario de libros de una biblioteca. Los datos viven en un
// objeto JSON y las operaciones de lectura/escritura se simulan como
// asincrónicas usando callbacks (setTimeout), imitando el acceso a un archivo.
// Escrito con ECMAScript (ES6+): arrow functions, const/let, template literals.
// -----------------------------------------------------------------------------

// Datos iniciales de libros en formato JSON.
// Cada libro tiene: titulo, autor, genero y disponible (true = disponible).
let biblioteca = {
  libros: [
    {
      titulo: "Cien años de soledad",
      autor: "Gabriel García Márquez",
      genero: "Realismo mágico",
      disponible: true,
    },
    { titulo: "1984", autor: "George Orwell", genero: "Distopía", disponible: true },
    {
      titulo: "El principito",
      autor: "Antoine de Saint-Exupéry",
      genero: "Fábula",
      disponible: false,
    },
  ],
};

// Retraso (ms) que simula la latencia de leer/escribir un "archivo".
const RETRASO = 600;

/**
 * Simula la LECTURA asíncrona de los datos JSON.
 * Tras un retraso, entrega una copia de los datos al callback.
 * @param {(datos: {libros: object[]}) => void} callback
 */
export const leerDatos = (callback) => {
  setTimeout(() => {
    // Se entrega una copia (parse/stringify) para no exponer la referencia interna.
    const copia = JSON.parse(JSON.stringify(biblioteca));
    callback(copia);
  }, RETRASO);
};

/**
 * Simula la ESCRITURA asíncrona de los datos JSON (opcional del enunciado).
 * Reemplaza el contenido almacenado y avisa al callback cuando "termina".
 * @param {{libros: object[]}} datos
 * @param {(datos: {libros: object[]}) => void} [callback]
 */
export const escribirDatos = (datos, callback = () => {}) => {
  setTimeout(() => {
    biblioteca = JSON.parse(JSON.stringify(datos));
    callback(JSON.parse(JSON.stringify(biblioteca)));
  }, RETRASO);
};

/**
 * Consulta el inventario y entrega la lista de libros al callback.
 * @param {(libros: object[]) => void} callback
 */
export const consultarLibros = (callback) => {
  leerDatos((datos) => callback(datos.libros));
};

/**
 * Agrega un nuevo libro: lee → valida → agrega → escribe (todo con callbacks).
 * @param {{titulo: string, autor: string, genero: string, disponible?: boolean}} libro
 * @param {(resultado: {ok: boolean, mensaje: string, libros?: object[]}) => void} callback
 */
export const agregarLibro = (libro, callback = () => {}) => {
  const titulo = String(libro?.titulo ?? "").trim();
  if (titulo === "") {
    callback({ ok: false, mensaje: "El título es obligatorio." });
    return;
  }

  leerDatos((datos) => {
    const existe = datos.libros.some(
      (l) => l.titulo.toLowerCase() === titulo.toLowerCase()
    );
    if (existe) {
      callback({ ok: false, mensaje: `El libro "${titulo}" ya está en el inventario.` });
      return;
    }

    const nuevoLibro = {
      titulo,
      autor: String(libro.autor ?? "").trim() || "Autor desconocido",
      genero: String(libro.genero ?? "").trim() || "Sin género",
      disponible: libro.disponible !== false, // por defecto disponible
    };
    datos.libros.push(nuevoLibro);

    escribirDatos(datos, (guardados) => {
      callback({
        ok: true,
        mensaje: `Libro "${titulo}" agregado al inventario.`,
        libros: guardados.libros,
      });
    });
  });
};

/**
 * Actualiza la disponibilidad de un libro por su título.
 * @param {string} titulo
 * @param {boolean} nuevoEstado - true = disponible, false = prestado.
 * @param {(resultado: {ok: boolean, mensaje: string, libros?: object[]}) => void} callback
 */
export const actualizarDisponibilidad = (titulo, nuevoEstado, callback = () => {}) => {
  const t = String(titulo ?? "").trim();

  leerDatos((datos) => {
    const libro = datos.libros.find(
      (l) => l.titulo.toLowerCase() === t.toLowerCase()
    );
    if (!libro) {
      callback({ ok: false, mensaje: `No se encontró el libro "${t}".` });
      return;
    }

    libro.disponible = Boolean(nuevoEstado);

    escribirDatos(datos, (guardados) => {
      callback({
        ok: true,
        mensaje: `"${libro.titulo}" ahora está ${libro.disponible ? "disponible" : "prestado"}.`,
        libros: guardados.libros,
      });
    });
  });
};
