import { useState } from 'react';

// Separation of Concerns (SoC):
// UI and state management remain in App.tsx.
// HTTP communication is delegated to chatService.ts.
import { sendChatMessage } from './services/chatService';

export default function App() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');

  async function sendMessage() {
    try {
      const reply = await sendChatMessage(message);
      setResponse(reply);
    } catch {
      setResponse('Backend connection failed');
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

      <button onClick={sendMessage}>Send</button>

      <p>{response}</p>
    </main>
  );
}