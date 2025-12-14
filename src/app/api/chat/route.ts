import OpenAI from 'openai';
import { OpenAIStream, StreamingTextResponse } from 'ai';
import { handleApiError } from '@/utils';
import { getModelConfig } from '@/config';

export const dynamic = 'force-dynamic';

const openai = new OpenAI({
  apiKey: getModelConfig().apiKey,
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const response = await openai.chat.completions.create({
      model: getModelConfig().model,
      stream: true,
      messages,
    });

    const stream = OpenAIStream(response);
    return new StreamingTextResponse(stream);
  } catch (error) {
    return handleApiError(error);
  }
}
