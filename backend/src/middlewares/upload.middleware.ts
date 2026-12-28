
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { randomUUID } from 'crypto';

const uploadDirectory = path.resolve(
    process.cwd(),
    'uploads',
    'documents'
);

fs.mkdirSync(uploadDirectory, { recursive: true });

const allowedMimeTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
];

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDirectory);
    },

    filename: (_req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        cb(null, `${randomUUID()}${extension}`);
    },
});

const fileFilter: multer.Options['fileFilter'] = (
    _req,
    file,
    cb
) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const allowedExtensions = ['.pdf', '.docx', '.txt'];

    if (
        !allowedMimeTypes.includes(file.mimetype) ||
        !allowedExtensions.includes(extension)
    ) {
        return cb(
            new Error('Only PDF, DOCX and TXT files are allowed')
        );
    }

    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024,
        files: 1,
    },
});

export default upload;
