# VENA Design Tokens

The code distribution of the VENA Design System Foundation for React and web
applications. It is generated from the variables in VENA DS - Foundation.

## Install

Install @vena/design-tokens with npm, then import @vena/design-tokens/css once
at the React application entry point.

Use setVenaTheme({ brand: "vena", mode: "light" }) or set the attributes
data-vena-brand and data-vena-mode declaratively on an application container.

Brands: vena, untitled, humain, mim.
Color modes: light, dark.

Brand and color mode are independent, so every brand supports both modes.

## Package exports

- @vena/design-tokens: typed theme helper.
- @vena/design-tokens/css: CSS custom properties and themes.
- @vena/design-tokens/tokens.json: canonical DTCG-compatible token source.

## Source of truth

Do not edit src/generated manually. These files are exported from Figma.
Run npm test after every regeneration.
