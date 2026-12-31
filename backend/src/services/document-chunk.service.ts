
import mongoose from 'mongoose';
import DocumentChunk from '@/models/document-chunk.model';

interface SaveDocumentChunksPayload {
    documentId: string;
    userId: string;
    chunks: string[];
}

export const saveDocumentChunksService = async (
    payload: SaveDocumentChunksPayload
) => {
    const { documentId, userId, chunks } = payload;

    if (!mongoose.Types.ObjectId.isValid(documentId) ||
        !mongoose.Types.ObjectId.isValid(userId)) {
        throw new Error('Invalid document or user ID');
    }

    const chunkDocuments = chunks.map((content, index) => ({
        documentId: new mongoose.Types.ObjectId(documentId),
        userId: new mongoose.Types.ObjectId(userId),
        chunkIndex: index,
        content,
    }));

    await DocumentChunk.deleteMany({ documentId, userId });

    if (chunkDocuments.length === 0) {
        return [];
    }

    return DocumentChunk.insertMany(chunkDocuments);
};
