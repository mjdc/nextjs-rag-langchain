export const MODEL_CONFIG = {
  default: {
    model: 'gpt-3.5-turbo',
    temperature: 0.8,
  },
  precise: {
    model: 'gpt-3.5-turbo',
    temperature: 0,
  },
} as const;

export type ModelConfigType = keyof typeof MODEL_CONFIG;

export function getModelConfig(type: ModelConfigType = 'default') {
  return {
    apiKey: process.env.OPENAI_API_KEY!,
    ...MODEL_CONFIG[type],
  };
}
