// The form pages show the server's error message from the link (?error=...).
// Anyone can make such a link, so a scammer could try to show "Pay the fee on WhatsApp +92..."
// inside our own red alert box. Our real messages never hold links, emails or long numbers,
// so we only show a message that looks like one of ours.
export function safeErrorMessage(message?: string | null): string | null {
  if (!message) return null;
  if (message.length > 400) return null;
  if (/https?:|www\.|\.com|@|\d{5,}|[<>{}]/i.test(message)) return null;
  return message;
}
