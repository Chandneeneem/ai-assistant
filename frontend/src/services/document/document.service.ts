
import api from '@/services/api/axios';
import DOCUMENT_ENDPOINTS from './document.endpoints';

import type {
    DocumentResponse,
    DocumentsListResponse,
} from './document.types';

// export const uploadDocumentService = async (
//     file: File
// ): Promise<DocumentResponse> => {
//     const formData = new FormData();

//     formData.append('file', file);

//     const { data } = await api.post<DocumentResponse>(
//         DOCUMENT_ENDPOINTS.UPLOAD,
//         formData
//     );

//     return data;
// };

export const uploadDocumentService = async (file: File) => {
    const formData = new FormData();

    formData.append('file', file);

    console.log('FormData file:', formData.get('file'));

    const { data } = await api.post(
        '/documents/upload',
        formData
    );

    return data;
};
export const getDocumentsService = async (): Promise<DocumentsListResponse> => {
    const { data } = await api.get<DocumentsListResponse>(
        DOCUMENT_ENDPOINTS.LIST
    );

    return data;
};
