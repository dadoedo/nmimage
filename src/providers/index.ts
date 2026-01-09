import type { VisionProvider, Provider, CliOptions } from '../types.js';
import { OpenAIProvider } from './openai.js';
import { OpenRouterProvider } from './openrouter.js';
import { GeminiProvider } from './gemini.js';

export function createProvider(provider: Provider | undefined, options: CliOptions): VisionProvider {
  // If provider is specified, use it with explicit API key check
  if (provider) {
    switch (provider) {
      case 'openai': {
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
          throw new Error('OPENAI_API_KEY environment variable is required');
        }
        return new OpenAIProvider(apiKey, options.model);
      }
      case 'openrouter': {
        const apiKey = process.env.OPENROUTER_API_KEY;
        if (!apiKey) {
          throw new Error('OPENROUTER_API_KEY environment variable is required');
        }
        return new OpenRouterProvider(apiKey, options.model);
      }
      case 'gemini': {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          throw new Error('GEMINI_API_KEY environment variable is required');
        }
        return new GeminiProvider(apiKey, options.model);
      }
      default:
        throw new Error(`Unknown provider: ${provider}`);
    }
  }

  // Auto-detect: check keys in order OpenAI → OpenRouter → Gemini
  if (process.env.OPENAI_API_KEY) {
    return new OpenAIProvider(process.env.OPENAI_API_KEY, options.model);
  }
  if (process.env.OPENROUTER_API_KEY) {
    return new OpenRouterProvider(process.env.OPENROUTER_API_KEY, options.model);
  }
  if (process.env.GEMINI_API_KEY) {
    return new GeminiProvider(process.env.GEMINI_API_KEY, options.model);
  }

  throw new Error('No API key found. Please set OPENAI_API_KEY, OPENROUTER_API_KEY, or GEMINI_API_KEY environment variable');
}

export { OpenAIProvider, OpenRouterProvider, GeminiProvider };
