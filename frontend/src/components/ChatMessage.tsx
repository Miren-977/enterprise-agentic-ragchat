// Presentation Layer
// Single Responsibility Principle (SRP):
// This component renders an individual chat message.

import type { ChatMessage as ChatMessageData } from '../types/chat';

// Define the component input.
interface ChatMessageProps {
  message: ChatMessageData;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  return (
    <div className={`chat-message ${message.role}`}>
      <div className="message-content">
        {message.content}
      </div>

      <span className="message-timestamp">
        {new Date(message.timestamp).toLocaleTimeString()}
      </span>
    </div>
  );
}