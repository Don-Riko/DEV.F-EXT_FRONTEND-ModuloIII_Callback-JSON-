// src/app.js
// -----------------------------------------------------------------------------
// CAPA DE DEMOSTRACIÓN POR CONSOLA (punto de entrada Node)
// Muestra el flujo con callbacks del gestor de biblioteca (leer/agregar/actualizar).
// Ejecutar con: `npm start` o `node src/app.js`
// -----------------------------------------------------------------------------

import {
  consultarLibros,
  agregarLibro,
  actualizarDisponibilidad,
} from "./biblioteca.js";

// Imprime la lista de libros de forma legible.
const mostrarLibros = (libros) => {
  console.log("📚 Inventario de libros:");
  libros.forEach((libro, i) => {
    const estado = libro.disponible ? "Disponible" : "Prestado";
    console.log(`   ${i + 1}. ${libro.titulo} — ${libro.autor} (${libro.genero}) [${estado}]`);
  });
};

const iniciarApp = () => {
  console.log("🏛️  Biblioteca — demo con callbacks y JSON\n");

  // 1) Consultar el inventario inicial (lectura asíncrona con callback).
  console.log("1️⃣  Consultando inventario inicial...");
  consultarLibros((libros) => {
    mostrarLibros(libros);

    // 2) Agregar un nuevo libro (callback anidado tras la lectura).
    console.log("\n2️⃣  Agregando 'Rayuela'...");
    agregarLibro(
      { titulo: "Rayuela", autor: "Julio Cortázar", genero: "Novela", disponible: true },
      (res) => {
        console.log(`   → ${res.mensaje}`);

        // Intento de duplicado (debe rechazarse).
        agregarLibro({ titulo: "1984", autor: "George Orwell", genero: "Distopía" }, (dup) => {
          console.log(`   → ${dup.mensaje}`);

          // 3) Actualizar disponibilidad de un libro.
          console.log("\n3️⃣  Prestando '1984'...");
          actualizarDisponibilidad("1984", false, (upd) => {
            console.log(`   → ${upd.mensaje}`);

            // Estado final del inventario.
            console.log("\n📋 Inventario final:");
            consultarLibros(mostrarLibros);
          });
        });
      }
    );
  });
};

iniciarApp();
