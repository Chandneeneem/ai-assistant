
import mongoose, { Schema, Document as MongoDocument } from 'mongoose';

export interface IDocument extends MongoDocument {
    userId: mongoose.Types.ObjectId;
    originalName: string;
    fileName: string;
    filePath: string;
    mimeType: string;
    size: number;
    status: 'uploaded' | 'processing' | 'ready' | 'failed';
}

const documentSchema = new Schema<IDocument>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        originalName: {
            type: String,
            required: true,
            trim: true,
        },
        fileName: {
            type: String,
            required: true,
        },
        filePath: {
            type: String,
            required: true,
        },
        mimeType: {
            type: String,
            required: true,
        },
        size: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ['uploaded', 'processing', 'ready', 'failed'],
            default: 'uploaded',
        },
    },
    { timestamps: true }
);

const DocumentModel = mongoose.model<IDocument>(
    'Document',
    documentSchema
);

export default DocumentModel;
