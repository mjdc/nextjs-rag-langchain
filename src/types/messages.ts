import type { Message as VercelChatMessage } from 'ai';

export type { Message as VercelChatMessage } from 'ai';

export interface ChatRequest {
  messages: VercelChatMessage[];
}

export interface ChatHistoryInput {
  chat_history: string;
  input: string;
}

export interface RAGInput {
  chat_history: string;
  question: string;
}
