import { Router } from "express";
import healthController from "../controller/health.js";

const router = Router();

router.get("/", healthController.getHealth);
router.post("/", healthController.postHealth);

export default router;
