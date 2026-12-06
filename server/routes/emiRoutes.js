import { Router } from "express";
import { calculateEmi } from "../controllers/emiController.js";
import validateEmi from "../middleware/validateEmi.js";

const router = Router();
router.post("/calculate", validateEmi, calculateEmi);

export default router;
