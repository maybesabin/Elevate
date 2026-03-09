import express from "express"
import { createProduct, getProducts, updateProduct } from "../controllers/productController";

const router = express.Router();

router.post("/", createProduct);
router.patch("/update/:id", updateProduct);
router.get("/", getProducts);

export default router;