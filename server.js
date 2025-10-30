import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Servir archivos estáticos (HTML, CSS, JS, imágenes)
app.use(express.static(__dirname));

// API que lista las imágenes dentro de /portafolio
app.get("/api/imagenes", (req, res) => {
  const folderPath = path.join(__dirname, "portafolio");
  fs.readdir(folderPath, (err, files) => {
    if (err) return res.status(500).json({ error: "No se pudo leer la carpeta" });

    const imagenes = files
      .filter(f => /\.(jpg|jpeg|png|webp|gif)$/i.test(f))
      .map(f => `/portafolio/${f}`);

    res.json(imagenes);
  });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
