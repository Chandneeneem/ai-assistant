
import { useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { useUploadDocument } from '@/services/document/document.hooks';

function DocumentUpload() {

const [file, setFile] = useState<File | null>(null);
const fileInputRef = useRef<HTMLInputElement>(null);

const uploadMutation = useUploadDocument();

const handleUpload = async () => {
    if (!file) return;
    console.log(file);
console.log(file.name, file.size, file.type);

    try {
        await uploadMutation.mutateAsync(file);

        setFile(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    } catch (error) {
        console.error('Document upload failed:', error);
    }
};
    return (
        <div className="card p-4 mb-4">
            <div className="text-center">
                <UploadCloud size={36} className="mb-2" />

                <h5>Upload Document</h5>

                <p className="text-muted">
                    Upload PDF, DOCX or TXT files (Maximum 10 MB)
                </p>

                {/* <input
                    id="document-file"
                    type="file"
                    className="form-control mb-3"
                    accept=".pdf,.docx,.txt"
                    onChange={(e) =>
                        setFile(e.target.files?.[0] || null)
                    }
                /> */}
                <input
    ref={fileInputRef}
    id="document-file"
    type="file"
    accept=".pdf,.docx,.txt"
    onChange={(event) => {
        setFile(event.target.files?.[0] || null);
    }}
/>

                <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!file || uploadMutation.isPending}
                    onClick={handleUpload}
                >
                    {uploadMutation.isPending
                        ? 'Uploading...'
                        : 'Upload Document'}
                </button>

                {uploadMutation.isError && (
                    <p className="text-danger mt-2 mb-0">
                        Document upload failed. Please try again.
                    </p>
                )}

                {uploadMutation.isSuccess && (
                    <p className="text-success mt-2 mb-0">
                        Document uploaded successfully.
                    </p>
                )}
            </div>
        </div>
    );
}

export default DocumentUpload;
