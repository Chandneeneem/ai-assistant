
// import mongoose from 'mongoose';
// import DocumentChunk from '@/models/document-chunk.model';

// interface SaveDocumentChunksPayload {
//     documentId: string;
//     userId: string;
//     chunks: string[];
// }

// export const saveDocumentChunksService = async (
//     payload: SaveDocumentChunksPayload
// ) => {
//     const { documentId, userId, chunks } = payload;

//     if (!mongoose.Types.ObjectId.isValid(documentId) ||
//         !mongoose.Types.ObjectId.isValid(userId)) {
//         throw new Error('Invalid document or user ID');
//     }

//     const chunkDocuments = chunks.map((content, index) => ({
//         documentId: new mongoose.Types.ObjectId(documentId),
//         userId: new mongoose.Types.ObjectId(userId),
//         chunkIndex: index,
//         content,
//     }));

//     await DocumentChunk.deleteMany({ documentId, userId });

//     if (chunkDocuments.length === 0) {
//         return [];
//     }

//     return DocumentChunk.insertMany(chunkDocuments);
// };


import mongoose from 'mongoose';
import DocumentChunk from '@/models/document-chunk.model';
import { generateEmbeddings } from '@/services/embedding.service';

interface SaveDocumentChunksPayload {
    documentId: string;
    userId: string;
    chunks: string[];
}

export const saveDocumentChunksService = async (
    payload: SaveDocumentChunksPayload
) => {
    const { documentId, userId, chunks } = payload;

    if (
        !mongoose.Types.ObjectId.isValid(documentId) ||
        !mongoose.Types.ObjectId.isValid(userId)
    ) {
        throw new Error('Invalid document or user ID');
    }

    if (chunks.length === 0) {
        return [];
    }

    // Generate embeddings for all chunks
    const embeddings = await generateEmbeddings(chunks);

    // Prepare chunk documents with embeddings
    const chunkDocuments = chunks.map((content, index) => ({
        documentId: new mongoose.Types.ObjectId(documentId),
        userId: new mongoose.Types.ObjectId(userId),
        chunkIndex: index,
        content,
        embedding: embeddings[index],
    }));

    // Remove previously saved chunks
    await DocumentChunk.deleteMany({ documentId, userId });

    // Save chunks with embeddings
    return DocumentChunk.insertMany(chunkDocuments);
};
