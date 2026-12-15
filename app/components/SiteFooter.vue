<script setup lang="ts">
import { getVisibleProducts, services, siteConfig } from '~/data/site'

const year = new Date().getFullYear()
const visibleProducts = getVisibleProducts()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <h2>Thoughtful digital work, built to last</h2>
        <p class="footer-copy">
          {{ siteConfig.intro }}
        </p>
      </div>

      <div>
        <h3>Products</h3>
        <ul class="footer-links">
          <li v-for="product in visibleProducts" :key="product.slug">
            <NuxtLink :to="`/products/${product.slug}`">{{ product.name }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h3>Services</h3>
        <ul class="footer-links">
          <li v-for="service in services" :key="service.slug">
            <NuxtLink :to="`/services/${service.slug}`">{{ service.name }}</NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer-bar">
      <p class="footer-bar__copy">© {{ year }} {{ siteConfig.companyName }}.</p>
      <div class="footer-social">
        <a
          href="https://www.facebook.com/herbdesigngroup"
          target="_blank"
          rel="noreferrer"
          class="footer-social__link"
          aria-label="Herb Design Group on Facebook"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" class="footer-social__icon">
            <path fill="currentColor" d="M13.5 21v-7h2.3l.4-3h-2.7V9.1c0-.9.3-1.6 1.6-1.6H16V4.8c-.2 0-.9-.1-1.8-.1-1.8 0-3.1 1.1-3.1 3.3V11H9v3h2.3v7h2.2Z" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/company/herbdesigngroup/"
          target="_blank"
          rel="noreferrer"
          class="footer-social__link"
          aria-label="Herb Design Group on LinkedIn"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" class="footer-social__icon">
            <path fill="currentColor" d="M6.94 8.5A1.56 1.56 0 1 1 6.9 5.4a1.56 1.56 0 0 1 .04 3.1ZM5.6 18.6V9.8h2.7v8.8H5.6Zm4.3 0V9.8h2.6V11h.04c.36-.69 1.25-1.42 2.57-1.42 2.75 0 3.26 1.8 3.26 4.14v4.88h-2.7v-4.33c0-1.03-.02-2.36-1.44-2.36-1.45 0-1.68 1.13-1.68 2.29v4.4H9.9Z" />
          </svg>
        </a>
      </div>
    </div>
  </footer>
</template>