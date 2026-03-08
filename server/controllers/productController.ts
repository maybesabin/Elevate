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

        if (!name || !description || !mainCategory || !subCategory || !variants || !images || !displayCategories) {
            return res.status(400).json({
                success: false,
                message: "Required fields cannot be empty."
            })
        }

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

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const decoded = getToken(req);

        if (decoded.role !== Role.ADMIN) {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only.",
            });
        }

        const { id } = req.params;
        const updateData: any = {};

        const allowedFields = [
            "name",
            "description",
            "images",
            "displayCategories",
        ];

        for (const key of allowedFields) {
            if (req.body[key] !== undefined) {
                updateData[key] = req.body[key];
            }
        }

        //update category
        if (req.body.mainCategory) {
            if (req.body.mainCategory === MainCategory.SHOES) {
                updateData.category = {
                    main: MainCategory.SHOES,
                    sub: {
                        SOLE_MATERIAL: req.body.subCategory?.SOLE_MATERIAL,
                        HEEL_SHAPE: req.body.subCategory?.HEEL_SHAPE
                    }
                };
            }

            if (req.body.mainCategory === MainCategory.CLOTHES) {
                updateData.category = {
                    main: MainCategory.CLOTHES,
                    sub: {
                        FABRIC_TYPE: req.body.subCategory?.FABRIC_TYPE,
                        FITTING_TYPE: req.body.subCategory?.FITTING_TYPE
                    }
                };
            }
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: (error as Error).message
        })
    }
}