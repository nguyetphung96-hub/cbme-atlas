/**
 * Minimal LLM client wrapper (placeholder).
 * Replace with your provider (OpenAI, Azure OpenAI, etc.).
 */
export async function callLLM({ system, user }) {
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) {
    // In skeleton mode, return a deterministic mock to keep app running.
    return { ok: true, mock: true, content: '[MOCK LLM OUTPUT] ' + user.slice(0, 120) };
  }

  // TODO: integrate real API call here
  return { ok: true, mock: false, content: '[TODO: REAL LLM CALL]' };
}
