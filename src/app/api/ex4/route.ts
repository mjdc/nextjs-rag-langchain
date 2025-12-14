import { createRAGChain, parseMessagesFromRequest, loadStatesData } from '@/services';
import { createStreamResponse, handleApiError } from '@/utils';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const { chatHistory, currentMessage } = parseMessagesFromRequest(messages);

    const docs = await loadStatesData();
    const chain = createRAGChain(docs);
    const stream = await chain.stream({
      chat_history: chatHistory,
      question: currentMessage,
    });

    return createStreamResponse(stream);
  } catch (error) {
    return handleApiError(error);
  }
}
