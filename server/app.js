import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";
import supplierRoutes from "./routes/supplierRoutes.js";
import requisitionRoutes from "./routes/requisitionRoutes.js";

const app = express();

// Permite recibir JSON
app.use(express.json());

// Permite conexiones desde React
app.use(cors());
app.use("/api", productRoutes);
app.use("/api", supplierRoutes);
app.use("/api", requisitionRoutes);
// Ruta raíz para confirmar que el servidor está activo
app.get('/', (req, res) => {
  res.send('Servidor ERP corriendo correctamente');
});

export default app;