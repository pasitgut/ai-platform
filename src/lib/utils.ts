import DOMPurify from "isomorphic-dompurify";

/**
 * Estimate token count based on character length.
 * 1 Token ≈ 2.5 characters for Thai/English mixed text.
 */
export const estimateTokens = (text: string): number => {
  if (!text.trim()) return 0;
  // Thai characters are often multi-byte and require more tokens than English
  // A safe ratio for Thai/English mixed is 2.5 characters per token
  return Math.ceil(text.length / 2.5);
};

/**
 * Sanitize HTML content to prevent XSS attacks.
 */
export const sanitize = (html: string): string => {
  return DOMPurify.sanitize(html);
};

/**
 * Get CSS class for token count warning colors.
 */
export const getTokenColorClass = (tokenCount: number): string => {
  if (tokenCount <= 400) return "bg-[var(--green)]/20 text-[#86efac] border-[var(--green)]/40";
  if (tokenCount <= 800) return "bg-orange-500/20 text-orange-300 border-orange-500/40";
  return "bg-red-500/20 text-red-300 border-red-500/40";
};

/**
 * Get human-readable label for token count status.
 */
export const getTokenLabel = (tokenCount: number): string => {
  if (tokenCount <= 400) return "Optimal Length";
  if (tokenCount <= 800) return "Moderate Length";
  return "Very Long (Careful!)";
};

/**
 * Get progress bar color based on token count.
 */
export const getTokenProgressBarColor = (tokenCount: number): string => {
  if (tokenCount <= 400) return "bg-[#86efac]";
  if (tokenCount <= 800) return "bg-orange-400";
  return "bg-red-400";
};
