import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./utils/db";
import userRoutes from "./routes/userRoutes";
import adminRoutes from "./routes/adminRoutes";
import productRoutes from "./routes/productRoutes";
import variantRoutes from "./routes/variantRoutes"

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World");
});

//user routes
app.use("/api/user", userRoutes)

//admin routes
app.use("/api/admin", adminRoutes);

//product routes
app.use("/api/products", productRoutes);

//variant routes
app.use("/api/variants", variantRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});