// Presentation Layer
// Component Composition:
// Combine chat components into a floating widget.

import { useState } from 'react';
import ChatHistory from './ChatHistory';
import ChatInput from './ChatInput';
import type { ChatMessage } from '../types/chat';

interface ChatWidgetProps {
  messages: ChatMessage[];
  message: string;
  isLoading: boolean;
  onMessageChange: (value: string) => void;
  onSend: () => void;
}

export default function ChatWidget({
  messages,
  message,
  isLoading,
  onMessageChange,
  onSend
}: ChatWidgetProps) {

  // Local State: control widget visibility.
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="chat-widget">

      {isOpen && (
        <section className="chat-widget-panel">

          <header className="chat-widget-header">
            <div>
              <h3>AI Assistant</h3>
              <span>Customer Support</span>
            </div>

            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </header>

          <ChatHistory messages={messages} />

          <ChatInput
            message={message}
            isLoading={isLoading}
            onMessageChange={onMessageChange}
            onSend={onSend}
          />

        </section>
      )}

      <button
        type="button"
        className="chat-widget-toggle"
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '×' : 'Chat'}
      </button>

    </div>
  );
}