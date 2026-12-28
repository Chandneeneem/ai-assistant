
import { Router } from 'express';
import upload from '@/middlewares/upload.middleware';
import authMiddleware from '@/middlewares/auth.middleware';
import {
    uploadDocument,
    getDocuments,
} from '@/controllers/document.controller';

const router = Router();

router.use(authMiddleware);

router.post(
    '/upload',
    upload.single('file'),
    uploadDocument
);

router.get('/', getDocuments);

export default router;
