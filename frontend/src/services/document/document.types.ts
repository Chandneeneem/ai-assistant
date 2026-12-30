
export interface DocumentItem {
    _id: string;
    originalName: string;
    fileName: string;
    mimeType: string;
    size: number;
    status: 'uploaded' | 'processing' | 'ready' | 'failed';
    createdAt: string;
    updatedAt: string;
}

export interface DocumentResponse {
    success: boolean;
    message: string;
    data: DocumentItem;
}

export interface DocumentsListResponse {
    success: boolean;
    message: string;
    data: DocumentItem[];
}
