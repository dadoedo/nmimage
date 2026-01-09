# nmimage

[![npm version](https://img.shields.io/npm/v/namemyimage.svg)](https://www.npmjs.com/package/namemyimage)
[![npm downloads](https://img.shields.io/npm/dm/namemyimage.svg)](https://www.npmjs.com/package/namemyimage)
[![license](https://img.shields.io/npm/l/namemyimage.svg)](https://github.com/dadoedo/nmimage/blob/main/LICENSE)

**AI-powered image renaming tool** – Generate semantic, human-readable filenames automatically.

> One image. One good name. Zero thinking.

## Features

- ✨ AI-powered semantic naming
- 🔄 Batch processing support
- 🌍 Multi-language output (English, Slovak, Czech)
- 🎨 Provider-agnostic (OpenAI, OpenRouter)
- 🔒 Safe collision handling
- 🧪 Dry-run mode

## Installation

```bash
npm install -g namemyimage
```

Or use with `npx`:

```bash
npx namemyimage ./images
```

## Usage

### Basic Usage

```bash
nmimage ./images
```

### With Options

```bash
nmimage ./images \
  --provider openai \
  --max-words 6 \
  --lang en \
  --context "marketing hero images" \
  --dry-run
```

## CLI Options

| Option | Description | Default |
|--------|-------------|---------|
| `--provider` | AI provider (`openai` \| `openrouter`) | `openai` |
| `--model` | Model name (provider-specific) | Provider default |
| `--max-words` | Maximum words in filename | `6` |
| `--lang` | Output language (`en` \| `sk` \| `cs`) | `en` |
| `--context` | Additional context for naming | - |
| `--dry-run` | Preview without making changes | `false` |

## Environment Variables

Set your API key based on the provider:

```bash
export OPENAI_API_KEY=sk-...
# or
export OPENROUTER_API_KEY=sk-or-...
```

## Examples

### Before

```
PN0001.png
IMG_2847.jpg
DSC_4821.png
```

### After

```
hero-woman-walking-in-rain.png
team-meeting-in-office.jpg
sunset-over-mountains.png
```

## Naming Rules

Generated filenames follow these rules:

- **Format**: kebab-case (lowercase with dashes)
- **Focus**: main subject → action → environment
- **Removes**: filler words, unnecessary colors, camera terms
- **Safe**: automatic collision handling with `-2`, `-3` suffixes

## Supported Formats

- `.jpg` / `.jpeg`
- `.png`
- `.gif`
- `.webp`

## Development

```bash
# Install dependencies
npm install

# Run in dev mode
npm run dev

# Build
npm run build

# Type check
npm run typecheck
```

## License

Apache-2.0

## Links

- [npm Package](https://www.npmjs.com/package/namemyimage)
- [GitHub](https://github.com/dadoedo/nmimage)
- [Issues](https://github.com/dadoedo/nmimage/issues)
