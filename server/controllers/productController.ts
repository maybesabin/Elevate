import { Request, Response } from "express";
import getToken from "../utils/jwt";
import { MainCategory, Role } from "../types/types";
import Product from "../models/Product";

export const createProduct = async (req: Request, res: Response) => {
    try {
        const decoded = getToken(req);

        if (decoded.role !== Role.ADMIN) {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only.",
            });
        }

        const { name, description, images, displayCategories, mainCategory, subCategory, variants } = req.body;

        var category;

        if (mainCategory === MainCategory.SHOES) {
            category = {
                main: MainCategory.SHOES,
                sub: {
                    SOLE_MATERIAL: subCategory.SOLE_MATERIAL,
                    HEEL_SHAPE: subCategory.HEEL_SHAPE
                }
            }
        } else if (mainCategory === MainCategory.CLOTHES) {
            category = {
                main: MainCategory.CLOTHES,
                sub: {
                    FABRIC_TYPE: subCategory.FABRIC_TYPE,
                    FITTING_TYPE: subCategory.FITTING_TYPE
                }
            };
        } else {
            return res.status(400).json({ message: "Invalid category" });
        }

        const product = await Product.create({
            name,
            description,
            images,
            displayCategories,
            category,
            variants
        })

        res.status(201).json({
            success: true,
            message: "Product added successfully.",
            product
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: (error as Error).message
        })
    }
}