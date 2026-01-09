/**
 * Core types for nmimage
 */

export type Provider = 'openai' | 'openrouter' | 'gemini';

export interface CliOptions {
  provider?: Provider;
  model?: string;
  maxWords: number;
  lang: string;
  context?: string;
  dryRun: boolean;
  skipNamed: boolean;
}

export interface ImageFile {
  path: string;
  originalName: string;
}

export interface RenameResult {
  originalPath: string;
  newPath: string;
  newName: string;
  success: boolean;
  skipped?: boolean;
  error?: string;
}

export interface VisionProvider {
  generateFilename(imagePath: string, options: CliOptions): Promise<string>;
}
