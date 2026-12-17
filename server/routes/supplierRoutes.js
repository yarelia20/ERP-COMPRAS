import { Router } from "express";

import { getSuppliers, createSupplier, updateSupplier, deleteSupplier } from "../controllers/supplierController.js";

const router = Router();

router.get("/suppliers", getSuppliers);
router.post("/suppliers", createSupplier);
router.put("/suppliers/:id", updateSupplier);
router.delete("/suppliers/:id", deleteSupplier)
export default router;