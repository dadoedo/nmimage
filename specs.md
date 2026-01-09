# NameMyImage – CLI & Web Tool Specs

## 1. Overview

**NameMyImage** is a developer-friendly tool that automatically renames images using AI-generated, semantic, human-readable filenames.

Example:

```
PN0001.png → hero-woman-walking-in-rain.png
```

The project consists of:

* **Open-source CLI tool** (npm package: `nmimage`)
* **Hosted web app** (namemyimage.com, paid)

The CLI acts as adoption + trust funnel for the web product.

---

## 2. Goals

* Generate **concise, semantic, kebab-case filenames** from images
* Support **batch processing (1–N images)**
* Be **provider-agnostic** (OpenAI, OpenRouter)
* Require **no backend** for CLI users
* Be safe, predictable, and dev-friendly

---

## 3. Non-Goals (MVP)

* No image tagging / DAM features
* No EXIF editing
* No cloud storage
* No GUI for CLI version

---

## 4. CLI Tool Specification

### Package

* Name: `nmimage`
* Distribution: npm (global + npx)
* License: Apache-2.0
* Repo: GitHub (personal account)

### Install & Run

```bash
npm install -g nmimage
nmimage ./images
```

or

```bash
npx nmimage ./images
```

---

### Supported Providers

* OpenAI
* OpenRouter
* Google Gemini

API keys are provided via environment variables:

```bash
OPENAI_API_KEY=...
OPENROUTER_API_KEY=...
GEMINI_API_KEY=...
```

If no provider is specified with `--provider`, the tool will auto-detect based on available API keys in the following order: OpenAI → OpenRouter → Gemini.

---

### CLI Arguments (MVP)

```bash
nmimage <path>
  --provider openai|openrouter|gemini   (optional, auto-detect if not specified)
  --model <model-name>
  --max-words <number>                  (default: 6)
  --lang <language-code>                (default: en, ISO 639-1: en, de, it, cs, sk, pl, etc.)
  --context "marketing hero"            (optional)
  --dry-run                             (no file changes)
```

---

### Naming Rules

* Output format: `kebab-case`
* Max words: configurable
* Remove:

  * filler words ("a", "the", "with")
  * colors unless dominant
  * camera / photography terms
* Focus order:

  1. main subject
  2. action
  3. environment

Example output:

```
hero-woman-walking-in-heavy-rain
```

---

### Collision Handling

If filename already exists:

```
hero-woman-in-rain.png
hero-woman-in-rain-2.png
```

---

## 5. Prompt Contract (Vision → Text)

The vision model **must return only a filename string**, no punctuation, no explanation.

Prompt intent:

* concise
* descriptive
* web-asset friendly
* no emojis

---

## 6. Architecture (CLI)

```
CLI
 ├─ input validation
 ├─ provider adapter
 ├─ vision prompt
 ├─ filename normalizer
 └─ filesystem rename
```

Providers are isolated behind a shared interface.

---

## 7. Web App (Future / Paid)

### Features

* Drag & drop upload
* Filename preview + manual edit
* Bulk rename + ZIP export
* Naming styles (SEO / dev / marketing)
* Project context & history

### Monetization

* Free: limited images/month
* Paid: higher limits, teams

---

## 8. Open Source Strategy

* CLI is fully open-source
* Web app is closed-source / hosted
* CLI README links to namemyimage.com

---

## 9. Success Criteria (MVP)

* Rename 100 images reliably
* Predictable, clean filenames
* < 5s per image (model-dependent)
* Zero backend costs for maintainer

---

## 10. Future Ideas

* JSON output mode
* GitHub Action
* Pre-commit hook
* VS Code extension

---

**Project mantra:**

> One image. One good name. Zero thinking.
