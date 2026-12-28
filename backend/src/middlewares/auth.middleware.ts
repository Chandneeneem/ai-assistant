
import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

interface AuthTokenPayload extends JwtPayload {
    id?: string;
    _id?: string;
    userId?: string;
}

export interface AuthRequest extends Request {
    user?: {
        id: string;
    };
}

const authMiddleware = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Authentication token is required',
            });
        }

        const token = authHeader.split(' ')[1];
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error('JWT_SECRET is not configured');
        }

        const decoded = jwt.verify(
            token,
            secret
        ) as AuthTokenPayload;

        const userId = decoded.id || decoded._id || decoded.userId;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: 'Invalid authentication token',
            });
        }

        req.user = { id: userId };

        next();
    } catch {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired authentication token',
        });
    }
};

export default authMiddleware;
