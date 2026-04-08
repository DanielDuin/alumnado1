const alumnos = require("./data/alumnos.json");

// Importar express
const express = require("express");

// Inicializar la aplicación
const app = express();

// Definir el puerto (puedes usar una variable de entorno o el 3000 por defecto)
const PORT = 3000;

// Middleware para entender JSON (opcional, muy común en APIs)
app.use(express.json());

// Definir una ruta básica (Endpoint)
app.get("/", (req, res) => {
  res.send("<h1>Alumnado running</h1>");
});

app.get("/prueba", (req, res) => {
  res.send("<h1>PRUEBA</h1>");
});

app.get("/alumnos", (req, res) => {
  console.log("Alumnos obtenidos:", alumnos);
  res.json(alumnos);
});

app.get("/alumno/:id", (req, res) => {
  const { id } = req.params;
  // Aquí podrías conectar a una base de datos y obtener el alumno por ID

  const alumno = alumnos.find((a) => a.id === parseInt(id));
  if (alumno) {
    console.log("Alumno obtenido:", alumno);
    res.json(alumno);
  } else {
    res.status(404).json({ message: "Alumno no encontrado" });
  }
});

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
