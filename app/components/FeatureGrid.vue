<script setup lang="ts">
interface FeatureItem {
  title: string
  text: string
  bullets?: string[]
  to?: string
  linkText?: string
  external?: boolean
}

withDefaults(defineProps<{
  items: FeatureItem[]
  columns?: 2 | 3
  variant?: 'card' | 'bento'
}>(), {
  columns: 3,
  variant: 'card'
})
</script>

<template>
  <div
    class="card-grid"
    :class="{
      'card-grid--two': columns === 2,
      'card-grid--bento': variant === 'bento'
    }"
  >
    <article
      v-for="(item, index) in items"
      :key="item.title"
      class="card card--feature"
      :class="{ 'card--bento': variant === 'bento' }"
    >
      <span v-if="variant === 'bento'" class="card-index">{{ String(index + 1).padStart(2, '0') }}</span>
      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>

      <ul v-if="item.bullets?.length" class="bullet-list">
        <li v-for="bullet in item.bullets" :key="bullet">{{ bullet }}</li>
      </ul>

      <NuxtLink
        v-if="item.to"
        :to="item.to"
        :target="item.external ? '_blank' : undefined"
        :rel="item.external ? 'noreferrer' : undefined"
        class="text-link"
      >
        {{ item.linkText || 'Learn more' }}
      </NuxtLink>
    </article>
  </div>
</template>
