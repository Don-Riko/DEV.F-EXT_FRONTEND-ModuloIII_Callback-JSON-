# 📚 Biblioteca de Libros — Callbacks y JSON

Proyecto del **Módulo III (Frontend)** de DEV.F. Gestiona el inventario de una pequeña biblioteca
usando **JSON** para almacenar los datos y **callbacks** para simular operaciones asincrónicas de
lectura y escritura (como si se leyera/escribiera un archivo).

El código parte del [gist de ejemplo del sensei](https://gist.github.com/heladio-devf-mx/b7f9cd1ffe11e2fd9a46cba6ef019ea1).

## 🌐 Demo en vivo (GitHub Pages)

👉 **https://don-riko.github.io/DEV.F-EXT_FRONTEND-ModuloIII_Callback-JSON-/**

## 🧩 El problema

Una biblioteca quiere una app para gestionar su inventario de libros. Cada libro tiene `titulo`,
`autor`, `genero` y `disponible`. La app debe permitir:

1. **Consultar** todos los libros (almacenados en formato JSON).
2. **Agregar** un nuevo libro a la colección.
3. **Actualizar la disponibilidad** de un libro (`disponible` / `prestado`).
4. *(Opcional)* **Simular** la lectura/escritura de un archivo JSON mediante **callbacks**.

## ⚙️ ¿Cómo se usan callbacks y JSON aquí?

- Los datos viven en un objeto **JSON** (`{ libros: [...] }`).
- `leerDatos(callback)` simula una **lectura asíncrona**: tras un `setTimeout`, entrega los datos
  al **callback**.
- `escribirDatos(datos, callback)` simula una **escritura asíncrona** de la misma forma.
- Agregar un libro y actualizar la disponibilidad usan estos callbacks (leer → modificar → escribir),
  imitando el patrón de trabajo con archivos o APIs.

## 📂 Estructura del proyecto

```
.
├── index.html                  # Interfaz web (UI) que se publica en GitHub Pages
├── src/
│   ├── biblioteca.js           # DATOS (JSON) + LÓGICA con callbacks (leer/escribir/agregar/actualizar)
│   ├── app.js                  # Demo por CONSOLA (punto de entrada Node)
│   └── ui.js                   # Interacción WEB (DOM)
├── package.json                # Configuración del proyecto (ESM)
└── .github/workflows/          # Workflow de despliegue a GitHub Pages
```

La lógica (`biblioteca.js`) está **separada** de las capas de interacción (`app.js` para consola e
`index.html` + `ui.js` para el navegador).

## 🚀 Cómo ejecutar

### En consola con Node.js
```bash
npm start
# o
node src/app.js
```

### En el navegador
Abre `index.html` (o visita la demo en GitHub Pages). Consulta el inventario, agrega libros y cambia
la disponibilidad; verás el pequeño retraso que simula la operación asíncrona con callbacks.

## 🧠 Conceptos aplicados

- **JSON** como formato de almacenamiento y `JSON.stringify` / `JSON.parse`.
- **Callbacks** para manejar operaciones asincrónicas (`setTimeout`).
- Patrón leer → modificar → escribir con callbacks.
- Arrow functions, `const`/`let`, template literals y módulos (ES6+).

## ✨ Extras añadidos

- **Escritura simulada** con callback (opcional del enunciado) al agregar/actualizar.
- Evita libros **duplicados** por título y valida datos.
- **Filtro** por disponibilidad y **búsqueda** por título/autor en la UI web.
- Vista del **JSON en crudo** para ver cómo se guardan los datos.

## 📜 Licencia

MIT
