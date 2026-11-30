
// Knowledge Layer
// Document Loader:
// Read Markdown documents from the internal knowledge base.

import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Define the structure of a raw document.
export interface RawDocument {
  filename: string;
  source: string;
  content: string;
}

// Define the default knowledge base location.
const KNOWLEDGE_BASE_PATH = join(
  process.cwd(),
  'knowledge-base'
);

// Load all Markdown documents asynchronously.
export async function loadDocuments(
  directory: string = KNOWLEDGE_BASE_PATH
): Promise<RawDocument[]> {

  // Read the directory contents.
  const entries = await readdir(directory, {
    withFileTypes: true
  });

  // Select Markdown files only.
  const markdownFiles = entries
    .filter(
      (entry) =>
        entry.isFile() &&
        entry.name.endsWith('.md')
    )
    .map((entry) => entry.name)
    .sort();

  // Prevent silent failures caused by an empty knowledge base.
  if (markdownFiles.length === 0) {
    throw new Error(
      'No Markdown documents found in the knowledge base.'
    );
  }

  // Read all selected documents concurrently.
  const documents = await Promise.all(
    markdownFiles.map(async (filename) => {

      const filePath = join(directory, filename);

      const content = await readFile(filePath, 'utf-8');

      return {
        filename,
        source: `knowledge-base/${filename}`,
        content
      };
    })
  );

  return documents;
}
