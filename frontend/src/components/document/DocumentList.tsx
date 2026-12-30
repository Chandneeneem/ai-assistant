
import { useDocuments } from '@/services/document/document.hooks';
import DocumentItem from './DocumentItem';

function DocumentList() {
    const { data, isLoading, isError, refetch } = useDocuments();

    if (isLoading) {
        return <p>Loading documents...</p>;
    }

    if (isError) {
        return (
            <div>
                <p className="text-danger">
                    Failed to load documents.
                </p>
                <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => refetch()}
                >
                    Retry
                </button>
            </div>
        );
    }

    const documents = data?.data || [];

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Uploaded Documents</h5>
                <span className="badge bg-primary">
                    {documents.length} Files
                </span>
            </div>

            {documents.length === 0 ? (
                <p className="text-muted">
                    No documents uploaded yet.
                </p>
            ) : (
                documents.map((document) => (
                    <DocumentItem
                        key={document._id}
                        document={document}
                    />
                ))
            )}
        </div>
    );
}

export default DocumentList;
