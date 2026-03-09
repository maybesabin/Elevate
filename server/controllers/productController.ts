import { Request, Response } from "express";
import getToken from "../utils/jwt";
import { Role } from "../types/types";
import Product from "../models/Product";
import Variant from "../models/Variant";

export const createProduct = async (req: Request, res: Response) => {
    try {
        const decoded = getToken(req);

        if (decoded.role !== Role.ADMIN) {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only.",
            });
        }

        const { name, description, images, displayCategories, category, variants } = req.body;

        if (!name || !description || !category || !images || !displayCategories) {
            return res.status(400).json({
                success: false,
                message: "Required fields cannot be empty."
            })
        }

        if (!variants || !Array.isArray(variants) || variants.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one variant is required."
            });
        }

        const product = await Product.create({
            name,
            description,
            images,
            displayCategories,
            category,
        })

        //add at least one variant before product is created
        const createdVariants = await Variant.insertMany(
            variants.map((variant: any) => ({
                ...variant,
                productId: product._id
            }))
        );

        product.variants = createdVariants.map(v => v._id);
        await product.save();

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

        const allowedFields = ["name", "description", "images", "displayCategories"];
        for (const key of allowedFields) {
            if (req.body[key] !== undefined) {
                updateData[key] = req.body[key];
            }
        }

        // Merge category if provided
        if (req.body.category) {
            const product = await Product.findById(id);
            if (!product) {
                return res.status(404).json({ success: false, message: "Product not found" });
            }

            updateData.category = {
                main: req.body.category.main || product.category.main,
                sub: {
                    ...product.category.sub,         // keep existing subfields
                    ...(req.body.category.sub || {}) // override only provided subfields
                }
            };
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            data: updatedProduct
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: (error as Error).message
        });
    }
};

export const getProducts = async (req: Request, res: Response) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;

        const skip = (page - 1) * limit;

        const products = await Product.find().skip(skip).limit(limit);
        const totalProducts = await Product.countDocuments();

        return res.status(200).json({
            success: true,
            page,
            limit,
            totalProducts,
            totalPages: Math.ceil(totalProducts / limit),
            products
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: (error as Error).message
        });
    }
}