import { z } from 'zod';

export const signupSchema = z.object({
    name: z.string().trim().min(3).max(50),
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(6),
});

export const loginSchema = z.object({
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(1),
});