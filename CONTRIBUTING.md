# Contributing

## Repository rules

- Figma is the source of truth for token names, values, aliases, brands, and
  modes.
- Never hand-edit files under src/generated.
- Keep runtime code in src and generated artifacts in dist.
- Every change must pass npm test.
- Use Conventional Commit messages.
- Do not introduce a new token in code before it exists and is approved in the
  VENA Foundation library.

## Change types

- Token value or alias: update Figma, export, build, test, then open a pull
  request.
- Runtime helper or packaging: update src or scripts, add checks, then open a
  pull request.
- Documentation: update Markdown files and verify all examples against the
  current package exports.

## Pull request checklist

- The Figma change is approved and published when applicable.
- Generated output contains only expected changes.
- npm test passes.
- Light and dark modes were checked.
- All affected brands were checked.
- Consumer migration notes are included for renamed or removed tokens.
