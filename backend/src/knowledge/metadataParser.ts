
// Knowledge Layer
// Metadata Parser:
// Extract and validate YAML metadata from Markdown documents.

import matter from 'gray-matter';
import type { RawDocument } from './documentLoader';

// Define the standardized document metadata.
export interface DocumentMetadata {
  document_id: string;
  title: string;
  category: string;
  language: string;
  version: string;
  source_type: string;
  status: string;
}

// Define the structure of a parsed document.
export interface ParsedDocument {
  filename: string;
  source: string;
  content: string;
  metadata: DocumentMetadata;
}

// Define mandatory metadata fields.
const REQUIRED_FIELDS = [
  'document_id',
  'title',
  'category',
  'language',
  'version',
  'source_type',
  'status'
] as const;

// Extract and validate document metadata.
export function parseDocument(
  document: RawDocument
): ParsedDocument {

  // Input Normalization:
  // Remove BOM, normalize line endings and leading whitespace.
  const normalizedContent = document.content
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n')
    .trimStart();

  // Separate YAML front matter from Markdown content.
  const { data, content } = matter(normalizedContent);

  // Validate mandatory metadata fields.
  for (const field of REQUIRED_FIELDS) {
    if (
      typeof data[field] !== 'string' ||
      data[field].trim() === ''
    ) {
      throw new Error(
        `Invalid metadata field "${field}" in ${document.filename}`
      );
    }
  }

  // Prevent empty documents from entering the pipeline.
  if (!content.trim()) {
    throw new Error(
      `Empty document content in ${document.filename}`
    );
  }

  // Build standardized metadata.
  const metadata: DocumentMetadata = {
    document_id: data.document_id,
    title: data.title,
    category: data.category,
    language: data.language,
    version: data.version,
    source_type: data.source_type,
    status: data.status
  };

  // Return the structured document.
  return {
    filename: document.filename,
    source: document.source,
    content: content.trim(),
    metadata
  };
}
