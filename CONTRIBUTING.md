# Contributing to nmimage

Thank you for your interest in contributing to nmimage! 🎉

## Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone git@github.com:YOUR_USERNAME/nmimage.git
   cd nmimage
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Build and test:
   ```bash
   npm run build
   npm link
   ```

## Development Workflow

### Project Structure

```
nmimage/
├── src/
│   ├── cli.ts              # CLI entry point
│   ├── types.ts            # TypeScript types
│   ├── utils.ts            # Utility functions
│   ├── locales.ts          # Language validation
│   ├── renamer.ts          # Core renaming logic
│   └── providers/          # AI provider implementations
│       ├── base.ts
│       ├── openai.ts
│       ├── openrouter.ts
│       ├── gemini.ts
│       └── index.ts
├── dist/                   # Built files (git-ignored)
└── specs.md               # Project specifications
```

### Making Changes

1. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes in `src/`

3. Build and test locally:
   ```bash
   npm run build
   npm run typecheck
   ```

4. Test the CLI:
   ```bash
   node dist/cli.js ./test-images --dry-run
   ```

### Code Style

- Use TypeScript strict mode
- Follow existing code conventions
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused

### Commit Messages

Use clear, descriptive commit messages:

```
feat: add support for AVIF image format
fix: handle special characters in filenames
docs: update README with new examples
refactor: simplify provider initialization
```

### Adding a New Provider

To add a new AI provider:

1. Create `src/providers/your-provider.ts` extending `BaseProvider`
2. Implement the `generateFilename()` method
3. Add provider to `src/providers/index.ts`
4. Update `src/types.ts` Provider type
5. Update CLI validation in `src/cli.ts`
6. Update README and CHANGELOG

### Testing

Before submitting a PR:

```bash
# Type check
npm run typecheck

# Build
npm run build

# Test locally
npm link
nmimage ./test-images --provider openai --dry-run
nmimage ./test-images --provider gemini --lang sk
nmimage ./test-images --skip-named
```

## Submitting a Pull Request

1. Push your changes to your fork
2. Open a Pull Request with:
   - Clear title describing the change
   - Description of what changed and why
   - Any breaking changes noted
   - Screenshots/examples if applicable

## Bug Reports

When filing a bug report, include:

- Node.js version (`node --version`)
- nmimage version (`nmimage --version`)
- Operating system
- Command you ran
- Expected vs actual behavior
- Error messages (if any)

## Feature Requests

For feature requests, describe:

- The problem you're trying to solve
- Your proposed solution
- Alternative solutions you've considered
- Examples of how it would work

## Questions?

Feel free to open an issue for questions or discussion!

## License

By contributing, you agree that your contributions will be licensed under the Apache-2.0 License.
