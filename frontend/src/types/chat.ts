// Presentation Layer - Shared Data Types.
// Type Safety: define a consistent message structure.

// Define the supported message roles.
export type MessageRole = 'user' | 'assistant' | 'error';

// Define the structure of a source citation.
export interface SourceCitation {
  reference: number;
  chunkId: string;
  documentId: string;
  title: string;
  section: string;
  source: string;
  sourceType: 'internal' | 'external';
  url?: string;
}

// Define the structured API response.
export interface ChatResponse {
  message: string;
  citations: SourceCitation[];
}

// Define the structure of a chat message.
export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  citations?: SourceCitation[];
}