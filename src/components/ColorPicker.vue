<script setup>
import { ref, computed } from 'vue'

// Props: data passed in from the parent (App.vue)
const props = defineProps({
  productName: { type: String, required: true },
  colors: { type: Array, required: true },
})

// ref = a reactive value. When it changes, the page updates.
const selectedId = ref(props.colors[0].id)

// computed = a value worked out from other values
const selectedColor = computed(() =>
  props.colors.find((color) => color.id === selectedId.value)
)

function selectColor(id) {
  selectedId.value = id
}
</script>

<template>
  <article class="product-card">
    <!-- Simple CSS "watch": the band color comes from the selected color -->
    <div
      class="watch"
      role="img"
      :aria-label="`${productName} in ${selectedColor.name}`"
      :style="{ '--band': selectedColor.hex }"
    >
      <div class="watch-face">
        <span class="watch-time">10:08</span>
      </div>
    </div>

    <h2 class="product-name">{{ productName }}</h2>
    <p class="product-price">{{ selectedColor.price }}</p>

    <fieldset class="color-options">
      <legend>Band color: <strong>{{ selectedColor.name }}</strong></legend>

      <!-- v-for = repeat this button once per color -->
      <button
        v-for="color in colors"
        :key="color.id"
        type="button"
        class="swatch"
        :class="{ 'is-selected': color.id === selectedId }"
        :style="{ background: color.hex }"
        :aria-pressed="color.id === selectedId"
        :aria-label="color.name"
        @click="selectColor(color.id)"
      ></button>
    </fieldset>

    <!-- aria-live: screen readers announce the change -->
    <p class="visually-hidden" aria-live="polite">
      {{ selectedColor.name }} selected
    </p>
  </article>
</template>

<style scoped>
.product-card {
  max-width: 22rem;
  margin: 0 auto;
  padding: 2rem;
  background: #fff;
  border-radius: 1rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.watch {
  --band: #333;
  position: relative;
  width: 9rem;
  height: 14rem;
  margin: 0 auto 1.5rem;
  background: var(--band);
  border-radius: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s ease;
}

.watch-face {
  width: 8rem;
  height: 8rem;
  border-radius: 50%;
  background: #1a1a1a;
  border: 0.5rem solid #9a9a9a;
  display: flex;
  align-items: center;
  justify-content: center;
}

.watch-time {
  color: #fff;
  font-size: 1.5rem;
  font-weight: 600;
}

.product-name {
  margin: 0 0 0.25rem;
  font-size: 1.5rem;
}

.product-price {
  margin: 0 0 1.5rem;
  color: #444;
}

.color-options {
  border: none;
  padding: 0;
  margin: 0;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.color-options legend {
  width: 100%;
  margin-bottom: 0.75rem;
}

.swatch {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  border: 2px solid #fff;
  box-shadow: 0 0 0 2px #767676;
  cursor: pointer;
}

.swatch.is-selected {
  box-shadow: 0 0 0 3px #fff, 0 0 0 5px #111;
}

/* Clear keyboard focus ring */
.swatch:focus-visible {
  outline: 3px solid #005fcc;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .watch {
    transition: none;
  }
}
</style>
