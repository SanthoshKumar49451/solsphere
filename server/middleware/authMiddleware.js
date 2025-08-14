import jwt from 'jsonwebtoken';
import Admin from '../models/adminModel.js';

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '') || req.headers.token;
        
        if (!token) {
            return res.json({
                success: false,
                message: "Access denied. Please login first"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Optional: verify user still exists
        const admin = await Admin.findById(decoded.id);
        if (!admin) {
            return res.json({
                success: false,
                message: "User not found. Please login again"
            });
        }

        req.userId = decoded.id;  // ✅ This is correct
        req.user = admin;
        
        next();
        
    } catch (error) {
        console.log("Auth middleware error:", error);
        return res.json({
            success: false,
            message: "Invalid or expired token. Please login again"
        });
    }
};

export default authMiddleware;