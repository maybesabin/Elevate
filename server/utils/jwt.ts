import { Request } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

const getToken = (req: Request): JwtPayload => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new Error("No token provided");
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET!
    ) as JwtPayload;

    return decoded;
};

export default getToken;