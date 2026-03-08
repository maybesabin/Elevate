import express from "express"
import { createProduct, updateProduct } from "../controllers/productController";

const router = express.Router();

router.post("/add", createProduct);
router.patch("/update/:id", updateProduct);

export default router;