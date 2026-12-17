import { Router } from "express";
import { getRequisitions, getRequisitionItems, updateRequisition } from "../controllers/requisitionController.js";

const router = Router();

router.get("/requisitions", getRequisitions);
router.get("/requisitions/:id/items", getRequisitionItems);
router.put("/requisitions/:id", updateRequisition);
export default router;