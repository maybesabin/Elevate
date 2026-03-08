import express from "express"
import { addVariant, updateVariant } from "../controllers/variantController";

const router = express.Router();

router.post("/variants", addVariant);
router.patch("/variants/:id", updateVariant);

export default router;