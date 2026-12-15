<script setup lang="ts">
import type { ProductDefinition } from '~/data/site'

defineProps<{
  products: ProductDefinition[]
}>()

function isPlatform(product: ProductDefinition) {
  return product.kind === 'platform'
}
</script>

<template>
  <div class="product-bento">
    <NuxtLink
      v-for="product in products"
      :key="product.slug"
      :to="`/products/${product.slug}`"
      class="product-tile"
      :class="{ 'product-tile--platform': isPlatform(product) }"
    >
      <div v-if="product.featureImage && !isPlatform(product)" class="product-tile__media">
        <img :src="product.featureImage.src" :alt="product.featureImage.alt" loading="lazy" />
      </div>
      <div class="product-tile__copy">
        <p v-if="!isPlatform(product)" class="product-tile__eyebrow">Software</p>
        <h3>{{ product.name }}</h3>
        <p>{{ product.tagline }}</p>
        <span class="product-tile__link">Explore</span>
      </div>
    </NuxtLink>
  </div>
</template>