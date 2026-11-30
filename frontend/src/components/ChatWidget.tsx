
// Presentation Layer
// Component Composition:
// Combine chat components into a floating white-label widget.

import { useState } from 'react';
import ChatHistory from './ChatHistory';
import ChatInput from './ChatInput';
import type { ChatMessage } from '../types/chat';
import { companyConfig } from '../config/company';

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
              <h3>{companyConfig.name}</h3>
              <span>{companyConfig.tagline}</span>
            </div>

            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </header>

          {/* Display the welcome screen before the conversation. */}
          {messages.length === 0 && (
            <div className="chat-welcome">

              <p>{companyConfig.welcomeMessage}</p>

              <div className="suggested-questions">
                {companyConfig.suggestedQuestions.map(
                  (question) => (
                    <button
                      key={question}
                      type="button"
                      className="suggested-question"
                      disabled={isLoading}
                      onClick={() => onMessageChange(question)}
                    >
                      {question}
                    </button>
                  )
                )}
              </div>

            </div>
          )}

          <ChatHistory messages={messages} />

          <ChatInput
            message={message}
            isLoading={isLoading}
            onMessageChange={onMessageChange}
            onSend={onSend}
          />

          {/* Identify the fictional demo company. */}
          <div className="chat-disclaimer">
            {companyConfig.disclaimer}
          </div>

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
