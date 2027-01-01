
// import mongoose, { Schema, Document as MongoDocument } from 'mongoose';

// export interface IDocumentChunk extends MongoDocument {
//     documentId: mongoose.Types.ObjectId;
//     userId: mongoose.Types.ObjectId;
//     chunkIndex: number;
//     content: string;
// }

// const documentChunkSchema = new Schema<IDocumentChunk>(
//     {
//         documentId: {
//             type: Schema.Types.ObjectId,
//             ref: 'Document',
//             required: true,
//             index: true,
//         },
//         userId: {
//             type: Schema.Types.ObjectId,
//             ref: 'User',
//             required: true,
//             index: true,
//         },
//         chunkIndex: {
//             type: Number,
//             required: true,
//         },
//         content: {
//             type: String,
//             required: true,
//         },
//     },
//     {
//         timestamps: true,
//     }
// );

// documentChunkSchema.index(
//     { documentId: 1, chunkIndex: 1 },
//     { unique: true }
// );

// const DocumentChunk = mongoose.model<IDocumentChunk>(
//     'DocumentChunk',
//     documentChunkSchema
// );

// export default DocumentChunk;

import mongoose, { Schema, Document as MongoDocument } from 'mongoose';

export interface IDocumentChunk extends MongoDocument {
    documentId: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    chunkIndex: number;
    content: string;
    embedding: number[];
}

const documentChunkSchema = new Schema<IDocumentChunk>(
    {
        documentId: {
            type: Schema.Types.ObjectId,
            ref: 'Document',
            required: true,
            index: true,
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        chunkIndex: {
            type: Number,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },
        embedding: {
            type: [Number],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

documentChunkSchema.index(
    { documentId: 1, chunkIndex: 1 },
    { unique: true }
);

const DocumentChunk = mongoose.model<IDocumentChunk>(
    'DocumentChunk',
    documentChunkSchema
);

export default DocumentChunk;
