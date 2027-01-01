
// import openai from '@/config/openai';

// export const generateEmbedding = async (
//     text: string
// ): Promise<number[]> => {
//     const response = await openai.embeddings.create({
//         model: 'text-embedding-3-small',
//         input: text,
//     });

//     return response.data[0].embedding;
// };

// export const generateEmbeddings = async (
//     texts: string[]
// ): Promise<number[][]> => {
//     if (texts.length === 0) {
//         return [];
//     }

//     const response = await openai.embeddings.create({
//         model: 'text-embedding-3-small',
//         input: texts,
//     });

//     return response.data.map((item) => item.embedding);
// };

import gemini from '@/config/gemini';

const EMBEDDING_MODEL = 'gemini-embedding-001';
const EMBEDDING_DIMENSIONS = 768;

export const generateEmbedding = async (
    text: string
): Promise<number[]> => {
    const embeddings = await generateEmbeddings([text]);
    return embeddings[0];
};

export const generateEmbeddings = async (
    texts: string[]
): Promise<number[][]> => {
    if (texts.length === 0) {
        return [];
    }

    const response = await gemini.models.embedContent({
        model: EMBEDDING_MODEL,
        contents: texts,
        config: {
            taskType: 'RETRIEVAL_DOCUMENT',
            outputDimensionality: EMBEDDING_DIMENSIONS,
        },
    });

    const embeddings = response.embeddings?.map(
        (item) => item.values ?? []
    );

    if (
        !embeddings ||
        embeddings.length !== texts.length ||
        embeddings.some(
            (embedding) => embedding.length !== EMBEDDING_DIMENSIONS
        )
    ) {
        throw new Error('Failed to generate valid Gemini embeddings');
    }

    return embeddings;
};
