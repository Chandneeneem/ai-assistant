
import {
    useMutation,
    useQuery,
    useQueryClient,
} from '@tanstack/react-query';

import {
    uploadDocumentService,
    getDocumentsService,
} from './document.service';

export const useDocuments = () => {
    return useQuery({
        queryKey: ['documents'],
        queryFn: getDocumentsService,
    });
};

export const useUploadDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: uploadDocumentService,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['documents'],
            });
        },
    });
};
