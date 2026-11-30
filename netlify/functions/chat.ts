
// API Layer
// Separation of Concerns (SoC):
// HTTP handling is separated from application logic.

import { processChatMessage } from '../../backend/src/services/chatService';

// Define the maximum allowed message length.
const MAX_MESSAGE_LENGTH = 2000;

export default async function handler(request: Request) {

  // Logging: incoming HTTP requests.
  console.info('[Chat API] Request received:', request.method);

  // Accept only POST requests.
  if (request.method !== 'POST') {
    return Response.json(
      { error: 'Method not allowed' },
      { status: 405 }
    );
  }

  // Error Handling: reject malformed JSON.
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: 'Invalid JSON' },
      { status: 400 }
    );
  }

  // Request Validation:
  // Ensure the incoming message is a valid, non-empty string
  // within the maximum allowed length.
  if (
    typeof body?.message !== 'string' ||
    body.message.trim().length === 0 ||
    body.message.length > MAX_MESSAGE_LENGTH
  ) {
    return Response.json(
      { error: 'Invalid message' },
      { status: 400 }
    );
  }

  // Error Handling: catch application failures.
  try {

    // Delegate processing to the Application Layer.
    const response = await processChatMessage(body.message);

    // Logging: successful application processing.
    console.info('[Chat API] Message processed successfully');

    // Logging: number of validated source references.
    console.info(
      '[Chat API] Source citations:',
      response.citations.length
    );

    // Return the structured application response.
    return Response.json(response);

  } catch (error) {

    // Logging: application failures.
    console.error(
      '[Chat API] Application processing failed:',
      error instanceof Error ? error.message : 'Unknown error'
    );

    // Return a generic error without exposing internal details.
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
