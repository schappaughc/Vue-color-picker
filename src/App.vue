<script setup>
import ColorPicker from './components/ColorPicker.vue'

// Sample data for a made-up product
const colors = [
  { id: 'slate', name: 'Slate Gray', hex: 'linear-gradient(135deg, #4a5560,  #878584)', price: '$449.99' },
  { id: 'ember', name: 'Ember Orange', hex: 'linear-gradient(135deg, #d9531e, #f48209)', price: '$479.99' },
  { id: 'glacier', name: 'Glacier Blue', hex: 'linear-gradient(135deg, #1d73b9, #6db9f6)', price: '$469.99' },
  { id: 'moss', name: 'Moss Green', hex: 'linear-gradient(135deg, #4f6b3a, #7d946a)', price: '$469.99' },
]
</script>

<template>
  <main>
    <h1>Choose Your Color</h1>
    <ColorPicker product-name="Trailmark 5" :colors="colors" />
  </main>
</template>