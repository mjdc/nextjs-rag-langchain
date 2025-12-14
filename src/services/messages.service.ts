import type { VercelChatMessage } from '@/types';

export function formatMessage(message: VercelChatMessage): string {
  return `${message.role}: ${message.content}`;
}

export function formatChatHistory(messages: VercelChatMessage[]): string {
  return messages.slice(0, -1).map(formatMessage).join('\n');
}

export function getCurrentMessage(messages: VercelChatMessage[]): string {
  const lastMessage = messages.at(-1);
  return lastMessage?.content ?? '';
}

export function parseMessagesFromRequest(messages: VercelChatMessage[]) {
  return {
    chatHistory: formatChatHistory(messages),
    currentMessage: getCurrentMessage(messages),
  };
}
