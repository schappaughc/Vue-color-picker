# Vue Color Picker

A small, accessible product color picker built with **Vue 3** and **Vite**. Choosing a band color updates the product preview, the color label and the price.

**Live demo:** https://telehealth-storefront-demo.vercel.app/

This is a learning project: my first Vue component, building on my experience with Alpine.js and Laravel Blade templates.

## Vue features used

- **`<script setup>` single-file component** (`src/components/ColorPicker.vue`)
- **Props** to pass product data from the parent (`App.vue`) into the component
- **`ref`** to store the selected color, and **`computed`** to look up its details
- **`v-for`** to render one button per color
- **`@click`** event handling
- **Dynamic bindings** (`:style`, `:class`, `:aria-pressed`)

## Accessibility

- Real `<button>` elements, so every color works with the keyboard (Tab, then Enter or Space)
- `aria-pressed` tells screen readers which color is selected
- Each swatch has an accessible name (`aria-label`)
- `fieldset` and `legend` group the options and show the current choice
- An `aria-live` region announces the new color when it changes
- Visible `:focus-visible` outline for keyboard users
- Respects `prefers-reduced-motion`

## Run it locally

```bash
npm install
npm run dev
```

Then open the local address Vite shows (usually http://localhost:5173).

## Build for production

```bash
npm run build
```
