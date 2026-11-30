// Presentation Layer
// Single Responsibility Principle (SRP):
// Handle the chat input and message submission.

// Define the component input.
interface ChatInputProps {
  message: string;
  isLoading: boolean;
  onMessageChange: (value: string) => void;
  onSend: () => void;
}

export default function ChatInput({
  message,
  isLoading,
  onMessageChange,
  onSend
}: ChatInputProps) {
  return (
    <form
      className="chat-input"
      onSubmit={(event) => {
        event.preventDefault();

        // Input Validation: reject empty messages.
        if (!message.trim() || isLoading) return;

        onSend();
      }}
    >
      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(event) => onMessageChange(event.target.value)}
        disabled={isLoading}
      />

      <button
        type="submit"
        disabled={isLoading || !message.trim()}
      >
        {isLoading ? 'Processing...' : 'Send'}
      </button>
    </form>
  );
}