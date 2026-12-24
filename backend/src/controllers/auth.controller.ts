import { Request, Response } from 'express';
import { signupService, loginService } from '@/services/auth.service';

// export const signup = async (req: Request, res: Response) => {
//     try {
//         const result = await signupService(req.body);

//         return res.status(201).json({
//             success: true,
//             message: 'Signup successful',
//             data: result,
//         });
//     } catch (error) {
//         if (error instanceof Error && error.message === 'EMAIL_ALREADY_EXISTS') {
//             return res.status(409).json({
//                 success: false,
//                 message: 'Email already registered',
//             });
//         }

//         return res.status(500).json({
//             success: false,
//             message: 'Signup failed',
//         });
//     }
// };

export const signup = async (req: Request, res: Response) => {
    try {
        const result = await signupService(req.body);

        return res.status(201).json({
            success: true,
            message: 'Signup successful',
            data: result,
        });
    } catch (error) {
        console.error('Signup Error:', error);

        if (error instanceof Error && error.message === 'EMAIL_ALREADY_EXISTS') {
            return res.status(409).json({
                success: false,
                message: 'Email already registered',
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Signup failed',
            error: error instanceof Error ? error.message : 'Unknown error',
        });
    }
};
export const login = async (req: Request, res: Response) => {
    try {
        const result = await loginService(req.body);

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: result,
        });
    } catch (error) {
        if (error instanceof Error && error.message === 'INVALID_CREDENTIALS') {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password',
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Login failed',
        });
    }
};