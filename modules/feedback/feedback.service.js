import { reviewFeedbackText } from '@/modules/ai/moderation.service.js';
import { logEvent } from '@/server/events/eventLogger.js';

/**
 * Example: student submits feedback -> GPT moderation -> save if approved.
 */
export async function submitFeedback({ studentId, text }) {
  const moderation = await reviewFeedbackText(text);
  await logEvent(moderation.approved ? 'FEEDBACK_APPROVED' : 'FEEDBACK_REJECTED', {
    studentId,
    reason: moderation.reason
  });

  // TODO: if approved, write to DB
  return moderation;
}
