
import { useState } from 'react';
import './App.css';

import ChatWidget from './components/ChatWidget';
import Navigation from './components/Navigation';
import EnterpriseDashboard from './components/EnterpriseDashboard';

import type { AppView } from './components/Navigation';
import type { ChatMessage, SourceCitation } from './types/chat';

import { sendChatMessage } from './services/chatService';

// Presentation Layer
// Component Composition and State Management:
// Coordinate application views and conversation state.

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('chat');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Encapsulation: centralize message creation.
  function addMessage(
    role: ChatMessage['role'],
    content: string,
    citations?: SourceCitation[]
  ) {
    const newMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role,
      content,
      timestamp: new Date().toISOString(),
      citations
    };

    setMessages((previous) => [...previous, newMessage]);
  }

  // Coordinate the request-response lifecycle.
  async function sendMessage() {
    const content = message.trim();

    // Input Validation.
    if (!content || isLoading) return;

    addMessage('user', content);
    setMessage('');
    setIsLoading(true);

    try {
      // Delegate HTTP communication to the service.
      const reply = await sendChatMessage(content);

      // Associate the response with its source citations.
      addMessage(
        'assistant',
        reply.message,
        reply.citations
      );

    } catch (error) {
      // Error Handling.
      addMessage(
        'error',
        error instanceof Error
          ? error.message
          : 'Backend connection failed'
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main>
      <h1>Enterprise Agentic RAGChat</h1>

      <Navigation
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* Conditional Rendering: display the selected view. */}
      {activeView === 'chat' ? (
        <section className="customer-chat">

          <div className="customer-hero">
            <h2>AI-powered customer support</h2>
            <p>Multilingual enterprise conversational AI</p>
            <p>Open the chat widget to start a conversation.</p>
          </div>

          <ChatWidget
            messages={messages}
            message={message}
            isLoading={isLoading}
            onMessageChange={setMessage}
            onSend={sendMessage}
          />

        </section>
      ) : (
        <EnterpriseDashboard />
      )}
    </main>
  );
}
