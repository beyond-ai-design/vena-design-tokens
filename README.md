# VENA Design Tokens

Code distribution of the VENA Design System Foundation for React and other web
applications. The package is generated from the variables in the Figma file
VENA DS - Foundation.

## What is included

- 737 Figma variables across primitives, brands, semantic colors, radius,
  spacing, widths, containers, and typography.
- Brand themes: VENA, Untitled UI, HUMAIN, and MIM.
- Light and dark semantic color modes.
- CSS custom properties for runtime styling.
- A typed helper for switching themes from React or plain JavaScript.
- Canonical token JSON for tooling and platform integrations.

## Install from GitHub

The repository is private. A developer must have access to the
beyond-ai-design organization.

Using SSH:

    npm install git+ssh://git@github.com/beyond-ai-design/vena-design-tokens.git

Using HTTPS:

    npm install git+https://github.com/beyond-ai-design/vena-design-tokens.git

The prepare script builds the distributable files automatically during install.

## React quick start

Import the stylesheet once in the application entry point:

    import "@vena/design-tokens/css";
    import { setVenaTheme } from "@vena/design-tokens";

    setVenaTheme({ brand: "vena", mode: "light" });

For declarative or scoped theming:

    export function App() {
      return (
        <main data-vena-brand="mim" data-vena-mode="dark">
          <button className="primaryAction">Continue</button>
        </main>
      );
    }

Use semantic tokens in component CSS:

    .primaryAction {
      color: var(--vena-colors-text-text-white);
      background: var(--vena-colors-background-bg-brand-solid);
      border-radius: var(--vena-radius-md);
      padding: var(--vena-spacing-md) var(--vena-spacing-xl);
    }

## Theme contract

Brand and color mode are independent:

| Attribute | Allowed values |
| --- | --- |
| data-vena-brand | vena, untitled, humain, mim |
| data-vena-mode | light, dark |

Set both attributes on document.documentElement for an application-wide theme,
or on a container to scope the theme to one product surface.

## Package exports

| Import | Purpose |
| --- | --- |
| @vena/design-tokens | Typed theme helper |
| @vena/design-tokens/css | CSS custom properties and theme selectors |
| @vena/design-tokens/tokens.json | Canonical DTCG-compatible token source |

## Rules for frontend teams

1. Use semantic color tokens in components. Do not consume primitive hex values
   for UI decisions.
2. Do not copy token values into application code.
3. Do not rename generated custom properties inside an application.
4. Keep brand selection separate from light/dark mode.
5. Submit token changes in Figma first; this repository is a distribution layer,
   not the design source of truth.

## Development

Requirements: Node.js 18 or newer.

    npm test

The test command regenerates dist and validates the supported themes, selectors,
JSON output, and theme helper.

See docs/UPDATING_TOKENS.md for the Figma-to-code workflow and CONTRIBUTING.md
for repository rules.

## Examples

- examples/mim-react: Arabic RTL investor-application card using the MIM brand
  in both light and dark modes.

## Documentation site

The site directory contains the visual semantic-color reference for frontend
teams. It compares Light and Dark modes and supports every brand.

## Source of truth

Do not manually edit src/generated. Those files are exported from
VENA DS - Foundation in Figma. Changes made only in this repository will be
overwritten by the next export.
