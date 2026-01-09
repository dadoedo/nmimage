import type { CliOptions, VisionProvider } from '../types.js';

/**
 * Base provider interface
 */
export abstract class BaseProvider implements VisionProvider {
  abstract generateFilename(imagePath: string, options: CliOptions): Promise<string>;

  protected buildPrompt(options: CliOptions): string {
    const { maxWords, lang, context } = options;

    const contextPart = context ? `Context: ${context}. ` : '';
    const languagePart = lang !== 'en' ? ` in ${lang} language` : ' in English';

    return `Generate a semantic, descriptive filename for this image. ${contextPart}Rules:
- Use kebab-case (lowercase with dashes)
- Maximum ${maxWords} words
- Focus on: main subject, action, environment (in that order)
- Remove filler words ("a", "the", "with")
- Remove colors unless dominant
- Remove photography/camera terms
- Output ONLY the filename${languagePart}, NO file extension, NO explanation, NO punctuation`;
  }
}
