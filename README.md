# frontend-template

This template contains a minimal setup of Evan's currently-favored stack for building
small (SSG) frontend projects!

Right now this is:
- pnpm
- Vite
- React
- TypeScript
- vscode
- Biome 
- knip
- vitest
- Github Pages
- Github Actions for PR previews

This setup works well for manual coding, but particularly shines with Copilot + Claude Opus 4.6
due to the layers of strict checks which help LLMs write proper code. `.github/copilot-instructions.md` is
included and describes the intended workflow.

## Quick start

Once you have pnpm:

```
pnpm install
```

Then:

```
pnpm dev
```

Visit http://localhost:5900 to see if it works!

## Commands

To format the codebase and run all checks (tsc + biome + knip + vitest)

```
pnpm checks
```

