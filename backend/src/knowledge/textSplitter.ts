
// Knowledge Layer
// Text Splitter:
// Split Markdown documents into semantically structured chunks.

import type {
  ParsedDocument,
  DocumentMetadata
} from './metadataParser';

// Define the structure of a knowledge chunk.
export interface KnowledgeChunk {
  id: string;
  source: string;
  heading: string;
  content: string;
  metadata: DocumentMetadata;
}

// Split a document using Markdown section headings.
export function splitDocument(
  document: ParsedDocument
): KnowledgeChunk[] {

  const chunks: KnowledgeChunk[] = [];

  const lines = document.content.split(/\r?\n/);

  let currentHeading = document.metadata.title;
  let currentLines: string[] = [];

  // Save the current section as a knowledge chunk.
  function saveChunk(): void {

    const content = currentLines.join('\n').trim();

    if (!content) {
      return;
    }

    chunks.push({
      id: `${document.metadata.document_id}-${chunks.length + 1}`,
      source: document.source,
      heading: currentHeading,
      content: `${currentHeading}\n\n${content}`,
      metadata: { ...document.metadata }
    });
  }

  // Process the document line by line.
  for (const line of lines) {

    // Detect Markdown headings from level 1 to level 6.
    const headingMatch = line.match(
      /^(#{1,6})\s+(.+)$/
    );

    if (headingMatch) {

      // Save the previous section.
      saveChunk();

      // Start a new section.
      currentHeading = headingMatch[2].trim();
      currentLines = [];

    } else {

      // Preserve the section content.
      currentLines.push(line);
    }
  }

  // Save the final section.
  saveChunk();

  return chunks;
}
