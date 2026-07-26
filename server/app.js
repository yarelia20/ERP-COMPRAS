import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";

const app = express();

// Permite recibir JSON
app.use(express.json());

// Permite conexiones desde React
app.use(cors());
app.use("/api", productRoutes);
// Ruta raíz para confirmar que el servidor está activo
app.get('/', (req, res) => {
  res.send('Servidor ERP corriendo correctamente');
});

export default app;