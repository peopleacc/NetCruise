export async function sendMessageToGemini(history: Array<{role:string,text:string}>, text: string) {
  // Placeholder implementation: replace with real API call.
  // Returns a canned reply so the chat widget still works in dev.
  await new Promise((r) => setTimeout(r, 600));
  return `Sorry, I can't access the Gemini API here — you asked: "${text}"`;
}
