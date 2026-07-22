# Updating tokens from Figma

## Source

- Figma file: VENA DS - Foundation
- Collections: _Primitives, 0. Brand, 1. Color modes, 2. Radius, 3. Spacing,
  4. Widths, 5. Containers, and 6. Typography.

## Workflow

1. Make and approve the variable change in Figma.
2. Confirm aliases resolve correctly for every affected brand and mode.
3. Export the complete file in DTCG JSON and CSS-variable formats.
4. Replace only the corresponding files under src/generated.
5. Run npm test.
6. Review the diff. A semantic change should not unexpectedly rewrite
   unrelated primitives or themes.
7. Open a pull request with the Figma context and consumer impact.

## Breaking changes

Renaming or removing a custom property is breaking. Add a migration note and
release a new major version. Prefer adding a replacement first, migrating
consumers, and removing the deprecated token in a later major release.

Changing a token value without changing its name is normally a visual change,
not an API change, but it still requires design review across all brands and
both color modes.

## Validation

At minimum verify:

- vena + light
- vena + dark
- mim + light
- mim + dark
- typography family selection for Arabic surfaces
- semantic backgrounds, text, borders, and focus rings
