<script setup lang="ts">
interface ManifestoItem {
  title: string
  text: string
}

defineProps<{
  title: string
  intro?: string
  items: ManifestoItem[]
}>()
</script>

<template>
  <div class="manifesto-block">
    <SectionHeading :title="title" :intro="intro" />
    <div class="manifesto-list">
      <article v-for="item in items" :key="item.title" class="manifesto-list__item">
        <h3>{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </article>
    </div>
  </div>
</template>