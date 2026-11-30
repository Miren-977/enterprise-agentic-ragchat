// Separation of Concerns (SoC):
// Separates HTTP communication from the user interface.

// High Cohesion:
// Groups chat-related API communication functions.

// Sends a user message to the backend and returns its response.
export async function sendChatMessage(message: string): Promise<string> {

  // Send an HTTP POST request to the Netlify API endpoint.
  const result = await fetch('/.netlify/functions/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },

    // Convert the message into JSON format.
    body: JSON.stringify({ message })
  });

  // Handle unsuccessful HTTP responses.
  // Error Handling: preserve the backend error message.
  if (!result.ok) {
    const errorData = await result.json();
    throw new Error(errorData.error || 'Request failed');
  }

  // Parse the JSON response received from the backend.
  const data = await result.json();

  // Return the backend message to the frontend.
  return data.message;
}