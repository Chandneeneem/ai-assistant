
import { FileText } from 'lucide-react';

import DocumentUpload from '@/components/document/DocumentUpload';
import DocumentList from '@/components/document/DocumentList';

function DocumentsPage() {
    return (
        <div className="container py-4">
            <div className="mb-4">
                <div className="d-flex align-items-center gap-2">
                    <FileText size={28} />
                    <h3 className="mb-0">My Documents</h3>
                </div>

                <p className="text-muted mt-2">
                    Upload and manage your knowledge base documents.
                </p>
            </div>

            <DocumentUpload />

            <DocumentList />
        </div>
    );
}

export default DocumentsPage;
