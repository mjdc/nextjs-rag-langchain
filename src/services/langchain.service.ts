import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from '@langchain/core/prompts';
import { HttpResponseOutputParser } from 'langchain/output_parsers';
import { RunnableSequence } from '@langchain/core/runnables';
import { formatDocumentsAsString } from 'langchain/util/document';
import type { Document } from '@langchain/core/documents';
import { getModelConfig, type ModelConfigType } from '@/config/models';
import { PROMPTS, type PromptType } from '@/config/prompts';

export interface ChainOptions {
  modelType?: ModelConfigType;
  streaming?: boolean;
  stopSequences?: string[];
}

export function createModel(options: ChainOptions = {}): ChatOpenAI {
  const { modelType = 'default', streaming = true, stopSequences } = options;
  const config = getModelConfig(modelType);

  const model = new ChatOpenAI({
    ...config,
    streaming,
  });

  if (stopSequences?.length) {
    return model.bind({ stop: stopSequences }) as ChatOpenAI;
  }

  return model;
}

export function createPrompt(type: PromptType): PromptTemplate {
  return PromptTemplate.fromTemplate(PROMPTS[type]);
}

export function createParser(): HttpResponseOutputParser {
  return new HttpResponseOutputParser();
}

export function createSimpleChain(promptType: PromptType, options: ChainOptions = {}) {
  const prompt = createPrompt(promptType);
  const model = createModel(options);
  const parser = createParser();

  return prompt.pipe(model).pipe(parser);
}

export function createRAGChain(docs: Document[], options: ChainOptions = {}) {
  const prompt = createPrompt('rag');
  const model = createModel({ ...options, modelType: 'precise' });
  const parser = createParser();

  return RunnableSequence.from([
    {
      question: (input: { question: string; chat_history: string }) => input.question,
      chat_history: (input: { question: string; chat_history: string }) => input.chat_history,
      context: () => formatDocumentsAsString(docs),
    },
    prompt,
    model,
    parser,
  ]);
}
