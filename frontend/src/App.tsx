import { useState } from 'react';
import './App.css';

// Separation of Concerns (SoC):
// UI and state management remain in App.tsx.
// HTTP communication is delegated to chatService.ts.
import { sendChatMessage } from './services/chatService';

export default function App() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');

  // Loading State: track request processing.
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage() {

    // Activate loading state.
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(message);
      setResponse(reply);
    } catch {
      setResponse('Backend connection failed');
    } finally {

      // Reset loading state regardless of success or failure.
      setIsLoading(false);
    }
  }

  return (
    <main>
      <h1>Enterprise Agentic RAGChat</h1>
      <p>Customer Chat</p>

      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      {/* Disable the button during request processing. */}
      <button onClick={sendMessage} disabled={isLoading}>
        {isLoading ? 'Processing...' : 'Send'}
      </button>

      <p>{response}</p>
    </main>
  );
}