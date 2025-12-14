import { createSimpleChain, parseMessagesFromRequest } from '@/services';
import { createStreamResponse, handleApiError } from '@/utils';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const { chatHistory, currentMessage } = parseMessagesFromRequest(messages);

    const chain = createSimpleChain('comedian', { stopSequences: ['?'] });
    const stream = await chain.stream({
      chat_history: chatHistory,
      input: currentMessage,
    });

    return createStreamResponse(stream);
  } catch (error) {
    return handleApiError(error);
  }
}
