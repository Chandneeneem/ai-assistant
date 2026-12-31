
import { Router } from 'express';
import upload from '@/middlewares/upload.middleware';
import authMiddleware from '@/middlewares/auth.middleware';
import {
    uploadDocument,
    getDocuments,
    processDocument,
} from '@/controllers/document.controller';

const router = Router();

router.use(authMiddleware);

router.post(
    '/upload',
    upload.single('file'),
    uploadDocument
);

router.get('/', getDocuments);
// router.post('/:id/process', processDocument);
router.post('/:id/process', (req, res, next) => {
    console.log('PROCESS ROUTE HIT');
    next();
}, processDocument);

export default router;
