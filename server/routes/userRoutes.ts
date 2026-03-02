import express from "express"
import { createUser, loginUser, userProfile } from "../controllers/userController";

const router = express.Router();

router.post("/login", loginUser);
router.post("/signup", createUser);
router.get("/profile", userProfile);

export default router;