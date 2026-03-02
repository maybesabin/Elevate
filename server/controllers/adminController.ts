import { Request, Response } from "express";
import User from "../models/User"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import { Role } from "../types/types";
import getToken from "../utils/jwt";

export const createAdmin = async (req: Request, res: Response) => {
    try {
        const { name, email, password, gender, permanentAddress, currentAddress, phone, dateOfBirth, profilePicture } = req.body;

        if (!name || !email || !password || !gender || !permanentAddress || !currentAddress || !dateOfBirth) {
            return res.status(400).json({
                success: false,
                message: "Required fields cannot be empty"
            })
        }

        const existingUser = await User.findOne({ email, role: "admin" });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User with this email already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({ name, email, role: Role.ADMIN, password: hashedPassword, gender, permanentAddress, currentAddress, phone, dateOfBirth, profilePicture });

        const userWithoutPassword = await User.findById(user._id).select("-password")

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user: userWithoutPassword
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: (error as Error).message
        })
    }
}

export const loginAdmin = async (req: Request, res: Response) => {
    try {
        const { email, password } = await req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Required fields cannot be empty."
            })
        }

        const user = await User.findOne({ email, role: "admin" })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User with this email is not found."
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Credentials do not match."
            })
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET!,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            success: true,
            message: "Logged in successfully",
            token
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: (error as Error).message
        })
    }
}

export const adminProfile = async (req: Request, res: Response) => {
    try {
        const decoded = getToken(req);

        if (decoded.role !== Role.ADMIN) {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admins only.",
            });
        }

        const user = await User.findById(decoded.id).select("-password")

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            success: true,
            user,
        });


    } catch (error) {
        res.status(500).json({
            success: false,
            message: (error as Error).message
        })
    }
}