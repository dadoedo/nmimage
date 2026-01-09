import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { createProvider } from './providers/index.js';
import { ImageRenamer } from './renamer.js';
import { isValidLanguage } from './locales.js';
import type { CliOptions } from './types.js';

const program = new Command();

program
  .name('nmimage')
  .description('AI-powered image renaming tool – generate semantic, human-readable filenames')
  .version('0.1.0')
  .argument('<path>', 'image file or directory to process')
  .option('--provider <type>', 'AI provider (openai | openrouter | gemini)')
  .option('--model <name>', 'model name to use')
  .option('--max-words <number>', 'maximum words in filename', '6')
  .option('--lang <lang>', 'output language code (e.g., en, de, it, cs, sk, pl)', 'en')
  .option('--context <text>', 'additional context for naming')
  .option('--skip-named', 'skip files that already have semantic kebab-case names', false)
  .option('--dry-run', 'preview changes without renaming', false)
  .addHelpText('after', `
Environment Variables (API Keys):
  OPENAI_API_KEY      For OpenAI provider (https://platform.openai.com/api-keys)
  OPENROUTER_API_KEY  For OpenRouter provider (https://openrouter.ai/keys)
  GEMINI_API_KEY      For Google Gemini provider (https://aistudio.google.com/apikey)

If no --provider is specified, the tool will auto-detect based on available API keys
in the following order: OpenAI → OpenRouter → Gemini

Examples:
  $ export OPENAI_API_KEY=sk-...
  $ nmimage ./images
  $ nmimage ./photo.jpg --provider gemini --lang sk
  $ nmimage ./folder --max-words 4 --context "product photos" --dry-run
  $ nmimage ./images --skip-named  # Skip files already in kebab-case format
`)
  .action(async (path: string, cmdOptions: any) => {
    try {
      // Validate options
      const options: CliOptions = {
        provider: cmdOptions.provider,
        model: cmdOptions.model,
        maxWords: parseInt(cmdOptions.maxWords, 10),
        lang: cmdOptions.lang,
        context: cmdOptions.context,
        skipNamed: cmdOptions.skipNamed,
        dryRun: cmdOptions.dryRun,
      };

      // Validation
      if (options.provider && !['openai', 'openrouter', 'gemini'].includes(options.provider)) {
        console.error(chalk.red(`Invalid provider: ${options.provider}`));
        process.exit(1);
      }

      if (!isValidLanguage(options.lang)) {
        console.error(chalk.red(`Invalid language code: ${options.lang}. Please use a valid ISO 639-1 language code (e.g., en, de, it, cs, sk, pl).`));
        process.exit(1);
      }

      if (isNaN(options.maxWords) || options.maxWords < 1) {
        console.error(chalk.red('--max-words must be a positive number'));
        process.exit(1);
      }

      // Show config
      console.log(chalk.cyan('\n🖼️  NameMyImage\n'));
      console.log(chalk.gray('Configuration:'));
      console.log(chalk.gray(`  Provider: ${options.provider}`));
      if (options.model) {
        console.log(chalk.gray(`  Model: ${options.model}`));
      }
      console.log(chalk.gray(`  Max words: ${options.maxWords}`));
      console.log(chalk.gray(`  Language: ${options.lang}`));
      if (options.context) {
        console.log(chalk.gray(`  Context: ${options.context}`));
      }
      if (options.skipNamed) {
        console.log(chalk.gray('  Skip well-named: yes'));
      }
      if (options.dryRun) {
        console.log(chalk.yellow('  Mode: DRY RUN (no changes will be made)'));
      }
      console.log();

      // Create provider and renamer
      const provider = createProvider(options.provider, options);
      const renamer = new ImageRenamer(provider);

      // Process images
      const spinner = ora('Processing images...').start();
      const results = await renamer.processPath(path, options);
      spinner.stop();

      // Display results
      console.log(chalk.bold(`\nProcessed ${results.length} image(s):\n`));

      for (const result of results) {
        if (result.skipped) {
          const originalName = chalk.gray(result.originalPath.split('/').pop());
          const skipped = chalk.blue('(skipped - already well-named)');
          console.log(`  ${originalName} ${skipped}`);
        } else if (result.success) {
          const originalName = chalk.gray(result.originalPath.split('/').pop());
          const newName = chalk.green(result.newName);
          console.log(`  ${originalName} → ${newName}`);
        } else {
          const originalName = chalk.gray(result.originalPath.split('/').pop());
          const error = chalk.red(`Error: ${result.error}`);
          console.log(`  ${originalName} → ${error}`);
        }
      }

      const successCount = results.filter(r => r.success && !r.skipped).length;
      const skippedCount = results.filter(r => r.skipped).length;
      const failCount = results.filter(r => !r.success).length;

      console.log();
      if (successCount > 0) {
        console.log(chalk.green(`✓ ${successCount} renamed successfully`));
      }
      if (skippedCount > 0) {
        console.log(chalk.blue(`⊘ ${skippedCount} skipped (already well-named)`));
      }
      if (failCount > 0) {
        console.log(chalk.red(`✗ ${failCount} failed`));
      }

      console.log();
    } catch (error) {
      console.error(chalk.red('\n✗ Error:'), error instanceof Error ? error.message : String(error));
      process.exit(1);
    }
  });

program.parse();
