// Presentation Layer - Shared Data Types.
// Type Safety: define a consistent message structure.

// Define the supported message roles.
export type MessageRole = 'user' | 'assistant' | 'error';

// Define the structure of a chat message.
export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
}