
// Presentation Layer
// Single Responsibility Principle (SRP):
// Handle the chat input and message submission.

import { useRef, useEffect } from 'react';
import { companyConfig } from '../config/company';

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

  // DOM Reference: access the input field.
  const inputRef = useRef<HTMLInputElement>(null);

  // Usability: restore focus after message processing.
  useEffect(() => {
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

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
        ref={inputRef}
        type="text"
        placeholder={companyConfig.inputPlaceholder}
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
