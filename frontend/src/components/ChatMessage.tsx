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

      {/* Conditional Rendering: display available source citations. */}
      {message.role === 'assistant' &&
        message.citations &&
        message.citations.length > 0 && (
          <div className="message-citations">

            <div className="citations-title">
              Sources
            </div>

            <ul className="citations-list">
              {message.citations.map((citation) => (
                <li
                  key={citation.reference}
                  className="citation-item"
                >
                  <span className="citation-reference">
                    [{citation.reference}]
                  </span>

                  <div className="citation-details">

                    {/* Render external sources as clickable links. */}
                    {citation.sourceType === 'external' &&
                      citation.url ? (
                        <a
                          className="citation-document"
                          href={citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {citation.title}
                        </a>
                      ) : (
                        <span className="citation-document">
                          {citation.title}
                        </span>
                      )}

                    <span className="citation-section">
                      {citation.section}
                    </span>

                    <span className="citation-document-id">
                      {citation.sourceType === 'external'
                        ? 'External Source'
                        : citation.documentId}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

          </div>
        )}

      <span className="message-timestamp">
        {new Date(message.timestamp).toLocaleTimeString()}
      </span>
    </div>
  );
}