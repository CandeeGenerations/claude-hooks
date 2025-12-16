# hooks

To install dependencies:

```bash
pnpm install
```

To run:

```bash
npx tsx index.ts
```

Add this to your `package.json` file for the project:

```json
{
  "scripts": {
    "postinstall": "cd .claude/hooks && pnpm install"
  }
}
```

Add this to your `~/.zshrc` file:

```zsh
# Usage: hooks-init [npm|pnpm]
hooks-init() {
  local pm="${1:-pnpm}"
  mkdir -p .claude/hooks
  npx degit CandeeGenerations/claude-hooks .claude/hooks
  $pm install --prefix .claude/hooks
  windsurf-next .claude/hooks/index.ts
  claude --model haiku "/hooks"
}
```
