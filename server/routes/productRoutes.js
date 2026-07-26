import { Router } from "express";

import { getProducts, createProduct, updateProduct } from "../controllers/productController.js";

const router = Router();

router.get("/products", getProducts);
router.post("/products", createProduct);
router.put("/products/:id", updateProduct);

export default router;