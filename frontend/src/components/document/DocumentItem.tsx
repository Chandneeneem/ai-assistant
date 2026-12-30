
import { FileText } from 'lucide-react';
import type { DocumentItem as Document } from '@/services/document/document.types';

interface Props {
    document: Document;
}

function DocumentItem({ document }: Props) {
    const fileSize = (document.size / 1024).toFixed(2);

    return (
        <div className="d-flex align-items-center justify-content-between border rounded p-3 mb-2">
            <div className="d-flex align-items-center gap-3">
                <FileText size={28} className="text-primary" />

                <div>
                    <h6 className="mb-1">
                        {document.originalName}
                    </h6>

                    <small className="text-muted">
                        {fileSize} KB
                    </small>
                </div>
            </div>

            <span className="badge bg-secondary">
                {document.status}
            </span>
        </div>
    );
}

export default DocumentItem;
