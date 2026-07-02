import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';

export interface ModelInfo {
  id: string;
  displayName: string;
}

export interface ProviderConfig {
  id: string;
  displayName: string;
  models: ModelInfo[];
}

export function getProvider(providerId: string, modelId: string) {
  switch (providerId) {
    case 'openai':
      return openai(modelId);
    case 'google':
      return google(modelId);
    default:
      throw new Error(`Unknown provider: ${providerId}`);
  }
}
