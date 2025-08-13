import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

// Load environment variables from .env file
dotenv.config();

const VerifyJWT = (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.token;
        if(!token) {
            return res.json({ status: false, message: "Token is required" });
        }

        // Verify Token 
        const decoded = jwt.verify(token as string, process.env.JWT_SECRET as string);
        if (!decoded) {
            return res.status(401).json({ status: false, message: "Invalid Token" });
        }
    
        return next();
    } 
    catch (error) {
        console.log(error);
        return res.status(500).json({ status: false, message: "Internal Server Error" });
    }
}

export default VerifyJWT;
