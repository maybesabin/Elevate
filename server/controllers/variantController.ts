import { Request, Response } from "express";
import mongoose from "mongoose";
import Variant from "../models/Variant";
import Product from "../models/Product";

export const addVariant = async (req: Request, res: Response) => {
    try {
        const { productId, attributes, price, stock } = req.body;

        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
        }

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        if (!attributes?.size || !attributes?.color) {
            return res.status(400).json({
                success: false,
                message: "Size and color are required"
            });
        }

        if (price == null || stock == null) {
            return res.status(400).json({
                success: false,
                message: "Price and stock are required"
            });
        }

        // prevent duplicate variant
        const existingVariant = await Variant.findOne({
            id: productId,
            "attributes.size": attributes.size,
            "attributes.color": attributes.color
        });

        if (existingVariant) {
            return res.status(400).json({
                success: false,
                message: "Variant with this size and color already exists"
            });
        }

        const newVariant = await Variant.create({
            productId,
            attributes,
            price,
            stock
        });

        // 6️⃣ Push variant into product
        product.variants.push(newVariant._id);
        await product.save();

        res.status(201).json({
            success: true,
            data: newVariant
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

export const updateVariant = async (req: Request, res: Response) => {
    try {
        const { id } = req.params; //variantId

        const allowedFields = ["price", "stock", "attributes"];
        const updateData: any = {};

        for (const key of allowedFields) {
            if (req.body[key] !== undefined) {
                updateData[key] = req.body[key];
            }
        }

        const updatedVariant = await Variant.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!updatedVariant) {
            return res.status(404).json({
                success: false,
                message: "Variant not found"
            });
        }

        res.status(200).json({
            success: true,
            data: updatedVariant
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};