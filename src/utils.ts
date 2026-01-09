import { basename, extname } from 'path';

/**
 * Checks if a filename is already well-named in kebab-case format
 * 
 * Criteria:
 * - All lowercase
 * - Uses only letters, numbers, and hyphens
 * - Has at least 2 meaningful words (not just "img-123" or "dsc-4821")
 * - Not dominated by numbers (camera codes like "dsc-1234", "img-9876")
 */
export function isWellNamedFile(filePath: string): boolean {
  const filename = basename(filePath, extname(filePath));

  // Must be lowercase and kebab-case format
  const kebabCasePattern = /^[a-z0-9]+(-[a-z0-9]+)+$/;
  if (!kebabCasePattern.test(filename)) {
    return false;
  }

  // Split into words
  const words = filename.split('-');

  // Must have at least 3 words to be considered "well-named"
  if (words.length < 3) {
    return false;
  }

  // Check if it looks like camera/generic naming (e.g., "img-1234", "dsc-4821", "photo-001")
  const cameraPatterns = [
    /^(img|image|dsc|pic|photo|pn|dn|file|scan)$/i,
  ];

  const firstWord = words[0].toLowerCase();
  if (cameraPatterns.some(pattern => pattern.test(firstWord))) {
    // If first word is generic, check if second word is mostly numbers
    const secondWord = words[1];
    if (/^\d+$/.test(secondWord)) {
      return false; // Looks like "img-1234"
    }
  }

  // Check if filename is dominated by numbers (more than 50% numeric words)
  const numericWords = words.filter(word => /^\d+$/.test(word));
  if (numericWords.length > words.length / 2) {
    return false;
  }

  // Passed all checks - looks well-named
  return true;
}
