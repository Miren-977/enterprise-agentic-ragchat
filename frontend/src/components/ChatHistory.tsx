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

  // Usability: smoothly scroll to the latest message.
  useEffect(() => {
    const container = historyRef.current;

    if (container) {
      // Accessibility: respect reduced motion preferences.
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      container.scrollTo({
        top: container.scrollHeight,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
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