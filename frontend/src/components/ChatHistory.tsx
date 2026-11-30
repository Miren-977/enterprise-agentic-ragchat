// Presentation Layer
// Component Composition:
// Build the chat history using individual message components.

import { useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import type { ChatMessage as ChatMessageData } from '../types/chat';

// Define the component input.
interface ChatHistoryProps {
  messages: ChatMessageData[];
}

export default function ChatHistory({ messages }: ChatHistoryProps) {

  // DOM Reference: access the chat history container.
  const historyRef = useRef<HTMLDivElement>(null);

  // Side Effect: scroll automatically when messages change.
  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop =
        historyRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="chat-history" ref={historyRef}>
      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
        />
      ))}
    </div>
  );
}