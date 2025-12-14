import { StreamingTextResponse, createStreamDataTransformer } from 'ai';

export function createStreamResponse(stream: ReadableStream): StreamingTextResponse {
  return new StreamingTextResponse(
    stream.pipeThrough(createStreamDataTransformer())
  );
}
