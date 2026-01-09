# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-01-09

### Added
- Initial release of namemyimage CLI tool (command: `nmimage`)
- AI-powered image renaming using OpenAI, OpenRouter, and Google Gemini
- Support for batch processing (single file or directory)
- Multi-language support (200+ languages via ISO 639-1 codes)
- Kebab-case filename generation with semantic naming
- `--provider` option for selecting AI provider (with auto-detection)
- `--model` option for custom model selection
- `--max-words` option to control filename length (default: 6)
- `--lang` option for output language (default: en)
- `--context` option for additional naming context
- `--skip-named` option to skip already well-named files
- `--dry-run` option for safe preview mode
- Automatic collision handling with numeric suffixes
- Support for JPG, PNG, GIF, and WebP formats
- Beautiful CLI output with colors and progress indicators

### Provider Support
- OpenAI (gpt-4o-mini default)
- OpenRouter (openai/gpt-4o-mini default)
- Google Gemini (gemini-2.0-flash-exp default)

### Documentation
- Comprehensive README with usage examples
- Apache-2.0 license
- Contributing guidelines

[0.1.0]: https://github.com/dadoedo/nmimage/releases/tag/v0.1.0
