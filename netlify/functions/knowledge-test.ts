// Testing Layer
// Knowledge Ingestion Test:
// Verify the document ingestion pipeline in the serverless environment.

import {
  ingestKnowledgeBase
} from '../../backend/src/knowledge/knowledgeService';

export const handler = async () => {

  try {

    console.info('[Knowledge Test] Starting ingestion.');

    const startTime = Date.now();

    // Execute the ingestion pipeline.
    const knowledgeBase = await ingestKnowledgeBase();

    // Calculate ingestion execution time.
    const durationMs = Date.now() - startTime;

    console.info('[Knowledge Test] Ingestion completed:', {
      documentCount: knowledgeBase.documentCount,
      chunkCount: knowledgeBase.chunkCount,
      durationMs
    });

    // Return diagnostic information.
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      },
      body: JSON.stringify({
        status: 'success',
        documentCount: knowledgeBase.documentCount,
        chunkCount: knowledgeBase.chunkCount,
        durationMs,
        sampleChunks: knowledgeBase.chunks.slice(0, 3).map(
          (chunk) => ({
            id: chunk.id,
            source: chunk.source,
            heading: chunk.heading,
            document_id: chunk.metadata.document_id,
            language: chunk.metadata.language
          })
        )
      }, null, 2)
    };

  } catch (error) {

    console.error('Knowledge ingestion failed:', error);

    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        status: 'error',
        message: 'Knowledge ingestion failed.'
      })
    };
  }
};