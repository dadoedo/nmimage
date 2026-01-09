import { readdir, rename, stat } from 'fs/promises';
import { join, dirname, extname, basename } from 'path';
import { existsSync } from 'fs';
import { isWellNamedFile } from './utils.js';
import type { CliOptions, ImageFile, RenameResult, VisionProvider } from './types.js';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];

export class ImageRenamer {
  private provider: VisionProvider;

  constructor(provider: VisionProvider) {
    this.provider = provider;
  }

  async processPath(inputPath: string, options: CliOptions): Promise<RenameResult[]> {
    const stats = await stat(inputPath);

    if (stats.isFile()) {
      return [await this.processImage(inputPath, options)];
    } else if (stats.isDirectory()) {
      const images = await this.findImages(inputPath);
      const results: RenameResult[] = [];

      for (const image of images) {
        const result = await this.processImage(image.path, options);
        results.push(result);
      }

      return results;
    }

    throw new Error(`Invalid path: ${inputPath}`);
  }

  private async findImages(dirPath: string): Promise<ImageFile[]> {
    const entries = await readdir(dirPath, { withFileTypes: true });
    const images: ImageFile[] = [];

    for (const entry of entries) {
      if (entry.isFile()) {
        const ext = extname(entry.name).toLowerCase();
        if (IMAGE_EXTENSIONS.includes(ext)) {
          images.push({
            path: join(dirPath, entry.name),
            originalName: entry.name,
          });
        }
      }
    }

    return images;
  }

  private async processImage(imagePath: string, options: CliOptions): Promise<RenameResult> {
    try {
      // Check if we should skip this file
      if (options.skipNamed && isWellNamedFile(imagePath)) {
        return {
          originalPath: imagePath,
          newPath: imagePath,
          newName: basename(imagePath),
          success: true,
          skipped: true,
        };
      }

      const ext = extname(imagePath);
      const dir = dirname(imagePath);

      // Generate new filename using AI
      const newName = await this.provider.generateFilename(imagePath, options);
      const finalName = `${newName}${ext}`;
      const newPath = join(dir, finalName);

      // Handle collisions
      const uniquePath = this.getUniqueFilename(newPath);

      // Perform rename (unless dry-run)
      if (!options.dryRun) {
        await rename(imagePath, uniquePath);
      }

      return {
        originalPath: imagePath,
        newPath: uniquePath,
        newName: basename(uniquePath),
        success: true,
      };
    } catch (error) {
      return {
        originalPath: imagePath,
        newPath: imagePath,
        newName: basename(imagePath),
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  private getUniqueFilename(filePath: string): string {
    if (!existsSync(filePath)) {
      return filePath;
    }

    const ext = extname(filePath);
    const dir = dirname(filePath);
    const nameWithoutExt = basename(filePath, ext);

    let counter = 2;
    let uniquePath = join(dir, `${nameWithoutExt}-${counter}${ext}`);

    while (existsSync(uniquePath)) {
      counter++;
      uniquePath = join(dir, `${nameWithoutExt}-${counter}${ext}`);
    }

    return uniquePath;
  }
}
