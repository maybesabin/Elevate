import express from "express"
import { adminProfile, createAdmin, loginAdmin } from "../controllers/adminController";

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/signup", createAdmin);
router.get("/profile", adminProfile)

export default router;