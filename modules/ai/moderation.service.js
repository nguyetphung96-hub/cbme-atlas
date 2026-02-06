import { callLLM } from '@/modules/ai/gptClient.js';
import { PROMPTS } from '@/modules/ai/promptRegistry.js';

export async function reviewFeedbackText(text) {
  const prompt = PROMPTS.FEEDBACK_REVIEW_V1;

  const resp = await callLLM({
    system: prompt.system,
    user:
      'Hãy trả lời JSON: {approved: boolean, reason: string}. Nội dung cần kiểm duyệt:\n' +
      text
  });

  // Skeleton: do not parse real JSON; keep robust
  // TODO: parse/validate with zod when you integrate real provider
  return {
    approved: true,
    reason: 'mock-approved',
    llm: resp
  };
}
