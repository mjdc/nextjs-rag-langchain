import { createSimpleChain } from '@/services';
import { createStreamResponse, handleApiError } from '@/utils';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const message = messages.at(-1).content;

    const chain = createSimpleChain('passthrough');
    const stream = await chain.stream({ message });

    return createStreamResponse(stream);
  } catch (error) {
    return handleApiError(error);
  }
}
