<script setup lang="ts">
import { siteConfig } from '~/data/site'

const isMenuOpen = ref(false)
const openGroup = ref<string | null>(null)
const route = useRoute()

function toggleGroup(label: string) {
  openGroup.value = openGroup.value === label ? null : label
}

function onGroupLabelClick(label: string) {
  if (!import.meta.client) {
    return
  }

  if (window.matchMedia('(max-width: 899px)').matches) {
    toggleGroup(label)
  }
}

function closeNav() {
  isMenuOpen.value = false
  openGroup.value = null
}

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
    openGroup.value = null
  }
)

watch(isMenuOpen, (open) => {
  if (!open) {
    openGroup.value = null
  }
})
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink to="/" class="brand" @click="isMenuOpen = false">
        <img src="/hdg-logo.svg" alt="" class="brand-logo" />
        <span class="brand-copy">
          <strong>{{ siteConfig.companyName }}</strong>
          <small class="brand-tagline">{{ siteConfig.taglineShort }}</small>
        </span>
      </NuxtLink>

      <button
        class="nav-toggle"
        :class="{ 'nav-toggle--open': isMenuOpen }"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-controls="primary-navigation"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="nav-toggle__bars" aria-hidden="true" />
        <span class="sr-only">Menu</span>
      </button>

      <nav id="primary-navigation" class="site-nav" :class="{ 'is-open': isMenuOpen }" aria-label="Primary">
        <div class="site-nav__inner">
        <ul class="nav-list">
          <li v-for="item in siteConfig.navigation" :key="item.label" class="nav-item">
            <NuxtLink
              v-if="item.to"
              :to="item.to"
              class="nav-link"
              :class="{ 'nav-link--cta': item.to === '/contact' }"
              @click="isMenuOpen = false"
            >
              {{ item.label }}
            </NuxtLink>

            <div v-else class="nav-group" :class="{ 'is-open': openGroup === item.label }">
              <button
                type="button"
                class="nav-group__label"
                :aria-label="`${item.label} menu`"
                :aria-expanded="openGroup === item.label"
                @click="onGroupLabelClick(item.label)"
              >
                {{ item.label }}
              </button>

              <div class="dropdown-panel" :aria-label="`${item.label} submenu`">
                <div class="dropdown-panel__inner">
                  <NuxtLink
                    v-for="child in item.children"
                    :key="child.to"
                    :to="child.to"
                    class="dropdown-link"
                    @click="closeNav"
                  >
                    {{ child.label }}
                  </NuxtLink>
                </div>
              </div>
            </div>
          </li>
        </ul>
        </div>
      </nav>
    </div>
  </header>
</template>
