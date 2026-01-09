import { GoogleGenerativeAI } from '@google/generative-ai';
import { readFile } from 'fs/promises';
import { BaseProvider } from './base.js';
import type { CliOptions } from '../types.js';

export class GeminiProvider extends BaseProvider {
  private client: GoogleGenerativeAI;
  private model: string;

  constructor(apiKey: string, model?: string) {
    super();
    this.client = new GoogleGenerativeAI(apiKey);
    this.model = model || 'gemini-1.5-flash';
  }

  async generateFilename(imagePath: string, options: CliOptions): Promise<string> {
    const imageBuffer = await readFile(imagePath);
    const base64Image = imageBuffer.toString('base64');
    const mimeType = this.getMimeType(imagePath);

    const model = this.client.getGenerativeModel({ model: this.model });

    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Image,
          mimeType,
        },
      },
      this.buildPrompt(options),
    ]);

    const response = await result.response;
    const filename = response.text().trim();
    return this.normalizeFilename(filename);
  }

  private getMimeType(filePath: string): string {
    const ext = filePath.split('.').pop()?.toLowerCase();
    const mimeTypes: Record<string, string> = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      gif: 'image/gif',
      webp: 'image/webp',
    };
    return mimeTypes[ext || ''] || 'image/jpeg';
  }

  private normalizeFilename(filename: string): string {
    return filename
      .toLowerCase()
      .replace(/[^a-z0-9-\s]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }
}
