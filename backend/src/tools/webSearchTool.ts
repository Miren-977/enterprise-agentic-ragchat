// Tool Layer
// Web Search Tool:
// Retrieve external information using the Tavily Search API.

export interface WebSearchResult {
  title: string;
  url: string;
  content: string;
  score: number;
}

export async function searchWeb(
  query: string
): Promise<WebSearchResult[]> {

  // Validate the search query.
  const normalizedQuery = query.trim();

  if (!normalizedQuery || normalizedQuery.length > 400) {
    throw new Error('Invalid web search query.');
  }

  // Retrieve the configured API key.
  const apiKey = process.env.TAVILY_API_KEY;

  if (!apiKey) {
    throw new Error('TAVILY_API_KEY is not configured.');
  }

  // Execute a controlled external search.
  const response = await fetch(
    'https://api.tavily.com/search',
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query: normalizedQuery,
        search_depth: 'basic',
        max_results: 5,
        include_answer: false,
        include_raw_content: false,
        include_images: false
      }),
      signal: AbortSignal.timeout(8000)
    }
  );

  // Validate the provider response.
  if (!response.ok) {
    throw new Error(`Web search failed: ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data.results)) {
    throw new Error('Invalid web search response.');
  }

  return data.results.slice(0, 5).map(
    (result: WebSearchResult) => ({
      title: result.title,
      url: result.url,
      content: result.content,
      score: result.score
    })
  );
}