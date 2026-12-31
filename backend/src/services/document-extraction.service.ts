
import fs from 'fs/promises';
import path from 'path';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';
import { PDFParse } from 'pdf-parse';

export const extractDocumentText = async (
    filePath: string,
    mimeType: string
): Promise<string> => {
    const extension = path.extname(filePath).toLowerCase();
    let extractedText = '';

    // if (mimeType === 'application/pdf' && extension === '.pdf') {
    //     const fileBuffer = await fs.readFile(filePath);
    //     const pdfData = await pdf(fileBuffer);
    //     extractedText = pdfData.text;
    // }
    if (mimeType === 'application/pdf' && extension === '.pdf') {
    const fileBuffer = await fs.readFile(filePath);

    const parser = new PDFParse({
        data: new Uint8Array(fileBuffer),
    });

    try {
        const pdfData = await parser.getText();
        extractedText = pdfData.text;
    } finally {
        await parser.destroy();
    }
}
    
    else if (
        mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' &&
        extension === '.docx'
    ) {
        const result = await mammoth.extractRawText({ path: filePath });
        extractedText = result.value;
    } else if (mimeType === 'text/plain' && extension === '.txt') {
        extractedText = await fs.readFile(filePath, 'utf-8');
    } else {
        throw new Error('Unsupported document format');
    }

    const cleanedText = extractedText.trim();

    if (!cleanedText) {
        throw new Error('No readable text found in document');
    }

    return cleanedText;
};
