// API Layer
// Separation of Concerns (SoC):
// HTTP handling is separated from application logic.

import { processChatMessage } from '../../backend/src/services/chatService';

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
  // Ensure the incoming message is a valid, non-empty string.
  if (
    typeof body?.message !== 'string' ||
    body.message.trim().length === 0
  ) {
    return Response.json(
      { error: 'Invalid message' },
      { status: 400 }
    );
  }

  // Error Handling: catch application failures.
  try {

    // Delegate processing to the Application Layer.
    const reply = await processChatMessage(body.message);

    // Logging: successful application processing.
    console.info('[Chat API] Message processed successfully');

    // Return the application response to the frontend.
    return Response.json({
      message: reply
    });

  } catch {

    // Logging: application failures.
    console.error('[Chat API] Application processing failed');

    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}