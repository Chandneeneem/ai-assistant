
import { Response } from 'express';
import { AuthRequest } from '@/middlewares/auth.middleware';
import {
    createDocumentService,
    getDocumentByIdService,
    getDocumentsService,
} from '@/services/document.service';

import {
    extractDocumentText,
} from '@/services/document-extraction.service';
import { splitTextIntoChunks } from '@/services/text-chunking.service';
import { saveDocumentChunksService } from '@/services/document-chunk.service';



export const uploadDocument = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please select a document to upload',
            });
        }

        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized user',
            });
        }

        const document = await createDocumentService({
            userId: req.user.id,
            originalName: req.file.originalname,
            fileName: req.file.filename,
            filePath: req.file.path,
            mimeType: req.file.mimetype,
            size: req.file.size,
        });

        return res.status(201).json({
            success: true,
            message: 'Document uploaded successfully',
            data: document,
        });
    } catch (error) {
        console.error('Document Upload Error:', error);

        // Remove uploaded file if database save fails.
        if (req.file) {
            const fs = await import('fs/promises');
            await fs.unlink(req.file.path).catch(() => undefined);
        }

        return res.status(500).json({
            success: false,
            message: 'Document upload failed',
        });
    }
};

export const getDocuments = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized user',
            });
        }

        const documents = await getDocumentsService(req.user.id);

        return res.status(200).json({
            success: true,
            message: 'Documents fetched successfully',
            data: documents,
        });
    } catch (error) {
        console.error('Get Documents Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch documents',
        });
    }
};

export const processDocument = async (
    req: AuthRequest,
    res: Response
) => {
     console.log('PROCESS DOCUMENT API CALLED');
    try {
        if (!req.user?.id) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized user',
            });
        }

        const { id } = req.params;

        const document = await getDocumentByIdService(
            id,
            req.user.id
        );

        if (!document) {
            return res.status(404).json({
                success: false,
                message: 'Document not found',
            });
        }

         console.log('File path:', document.filePath);
console.log('MIME type:', document.mimeType);
        const extractedText = await extractDocumentText(
            document.filePath,
            document.mimeType
        );
       
        const chunks = splitTextIntoChunks(extractedText);


        const savedChunks = await saveDocumentChunksService({
    documentId: document.id,
    userId: req.user.id,
    chunks,
});
return res.status(200).json({
    success: true,
    message: 'Document processed and chunked successfully',
    data: {
        documentId: document._id,
        originalName: document.originalName,
        totalChunks: chunks.length,
        // chunks,
         chunks: savedChunks,
    },
});

        // return res.status(200).json({
        //     success: true,
        //     message: 'Document text extracted successfully',
        //     data: {
        //         documentId: document._id,
        //         originalName: document.originalName,
        //         extractedText,
        //     },
        // });
    } 
    // catch (error) {
    //     console.error('Document Processing Error:', error);

    //     return res.status(500).json({
    //         success: false,
    //         message: 'Document processing failed',
    //     });
    // }
    catch (error) {
    console.error('Document processing error:', error);

    res.status(500).json({
        success: false,
        message: 'Document processing failed',
        error: error instanceof Error ? error.message : 'Unknown error',
    });
}
};

