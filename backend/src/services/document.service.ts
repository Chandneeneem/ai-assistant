
import mongoose from 'mongoose';
import DocumentModel from '@/models/document.model';

interface CreateDocumentPayload {
    userId: string;
    originalName: string;
    fileName: string;
    filePath: string;
    mimeType: string;
    size: number;
}

export const createDocumentService = async (
    payload: CreateDocumentPayload
) => {
    const document = await DocumentModel.create({
        userId: new mongoose.Types.ObjectId(payload.userId),
        originalName: payload.originalName,
        fileName: payload.fileName,
        filePath: payload.filePath,
        mimeType: payload.mimeType,
        size: payload.size,
    });

    return document;
};

export const getDocumentsService = async (userId: string) => {
    return DocumentModel.find({ userId })
        .select('-filePath')
        .sort({ createdAt: -1 });
};
export const getDocumentByIdService = async (
    documentId: string,
    userId: string
) => {
    return DocumentModel.findOne({
        _id: documentId,
        userId,
    });
};
