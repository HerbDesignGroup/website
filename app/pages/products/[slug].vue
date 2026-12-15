<script setup lang="ts">
import { useProductReleases } from '~/composables/useProductReleases'
import { getProductBySlug } from '~/data/site'

const route = useRoute()
const router = useRouter()
const matchedProduct = getProductBySlug(route.params.slug as string)

if (!matchedProduct) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Product not found'
  })
}

const product = matchedProduct
const isPlatform = computed(() => product.kind === 'platform')
const featuresTitle = computed(() => product.featuresTitle ?? 'Platform features')
const pricingIntro = computed(() => product.pricingIntro ?? 'Choose the plan that fits your needs.')
const { releases } = useProductReleases(product)
const latestRelease = computed(() => releases.value[0] ?? null)
const olderReleases = computed(() => releases.value.slice(1))
const purchaseUrl = computed(() => product.purchaseUrl ?? '')
const latestDownloadUrl = computed(() => {
  const src = product.releaseSource
  if (
    src?.provider === 'github'
    && src.latestAssetName
    && product.releaseFallbackTag
  ) {
    return `https://github.com/${src.owner}/${src.repo}/releases/download/${encodeURIComponent(product.releaseFallbackTag)}/${encodeURIComponent(src.latestAssetName)}`
  }

  return latestRelease.value?.downloads?.[0]?.url || purchaseUrl.value
})

const heroActions = computed(() => {
  if (isPlatform.value) {
    return [
      {
        label: 'View the demo',
        to: product.demoUrl ?? '/contact',
        external: Boolean(product.demoUrl)
      },
      {
        label: 'Let\'s get in touch!',
        to: '/contact',
        variant: 'secondary' as const
      }
    ]
  }

  return [
    {
      label: 'Purchase a license',
      to: purchaseUrl.value,
      external: true
    },
    {
      label: 'Download latest version',
      to: latestDownloadUrl.value,
      external: true,
      variant: 'secondary' as const
    }
  ]
})

useSeoMeta({
  title: product.name,
  description: product.summary,
  ogTitle: `${product.name} | Herb Design Group`,
  ogDescription: product.summary
})

function hasPolarCheckoutId() {
  const raw = route.query.checkout_id
  const id = Array.isArray(raw) ? raw[0] : raw
  return typeof id === 'string' && id.trim().length > 0
}

const showPolarCheckoutThanks = ref(false)

function syncPolarCheckoutThanks() {
  if (isPlatform.value) {
    showPolarCheckoutThanks.value = false
    return
  }

  showPolarCheckoutThanks.value = hasPolarCheckoutId()
}

function dismissPolarCheckoutThanks() {
  showPolarCheckoutThanks.value = false

  if (!hasPolarCheckoutId()) {
    return
  }

  const nextQuery = { ...route.query }
  delete nextQuery.checkout_id
  router.replace({ path: route.path, query: nextQuery })
}

onMounted(() => {
  syncPolarCheckoutThanks()
})

watch(() => route.query.checkout_id, () => {
  syncPolarCheckoutThanks()
})
</script>

<template>
  <div>
    <PurchaseThanksDialog
      v-if="!isPlatform"
      :open="showPolarCheckoutThanks"
      :product-name="product.name"
      @close="dismissPolarCheckoutThanks"
    />

    <HeroSection
      layout="compact"
      eyebrow="Products"
      :title="product.name"
      :intro="product.summary"
      :actions="heroActions"
    />

    <section class="section-block">
      <div class="container split-section">
        <div>
          <SectionHeading
            :title="product.tagline"
          />

          <div class="page-copy">
            <p v-for="paragraph in product.description" :key="paragraph">{{ paragraph }}</p>
          </div>
        </div>

        <div v-if="product.featureImage" class="image-panel image-panel--contain">
          <img :src="product.featureImage.src" :alt="product.featureImage.alt">
        </div>

        <div v-else-if="!isPlatform" class="card">
          <h3>Get your license and get started.</h3>
          <p>
            Purchase {{ product.name }} securely below. Once licensed, you can download the current build whenever you need it.
          </p>
          <a
            :href="purchaseUrl"
            class="button button-primary polar-button"
            data-polar-checkout
            data-polar-checkout-theme="dark"
          >
            Purchase
          </a>
        </div>
      </div>
    </section>

    <section v-if="isPlatform && product.features?.length" class="section-block section-block--soft">
      <div class="container">
        <SectionHeading
          :title="featuresTitle"
        />

        <div class="card">
          <ul class="bullet-list features-list">
            <li v-for="feature in product.features" :key="feature">{{ feature }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section v-if="isPlatform && product.pricingPlans?.length" class="section-block">
      <div class="container">
        <SectionHeading
          title="Simple monthly plans"
          :intro="pricingIntro"
        />

        <div class="card-grid pricing-grid">
          <article
            v-for="plan in product.pricingPlans"
            :key="plan.name"
            class="card card--feature pricing-card"
          >
            <p class="eyebrow">
              {{ plan.optional ? 'Optional add-on' : 'Required' }}
            </p>
            <h3>{{ plan.name }}</h3>
            <p class="pricing-card__price">
              <strong>{{ plan.price }}</strong>
              <span class="muted"> / {{ plan.period }}</span>
            </p>
            <p>{{ plan.description }}</p>
          </article>
        </div>

        <div class="pricing-cta">
          <p>Ready to get started or want to schedule a demo?</p>
          <NuxtLink to="/contact" class="button button-primary">
            Contact Us
          </NuxtLink>
        </div>
      </div>
    </section>

    <section v-if="!isPlatform" class="section-block">
      <div class="container">
        <ReleasePanel
          :latest-release="latestRelease"
          :older-releases="olderReleases"
        />
      </div>
    </section>

    <section v-if="product.documents?.length" class="section-block section-block--soft">
      <div class="container">
        <SectionHeading
          title="Guides, setup help, and policies"
        />

        <div class="card-grid card-grid--two">
          <article v-for="document in product.documents" :key="document.slug" class="card card--feature">
            <h3>{{ document.title }}</h3>
            <p>{{ document.summary }}</p>
            <a
              v-if="document.external"
              :href="document.to"
              class="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              View PDF
            </a>
            <NuxtLink v-else :to="document.to" class="text-link">Read</NuxtLink>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.pricing-grid {
  margin-top: 1.5rem;
}

.pricing-card .eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0 0 0.45rem;
  padding: 0.38rem 0.72rem;
  border-radius: 999px;
  border: 1px solid rgba(98, 114, 84, 0.12);
  background: rgba(98, 114, 84, 0.08);
  color: var(--primary-dark);
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.pricing-card .eyebrow::before {
  content: "";
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--accent));
}

.pricing-card__price {
  margin: 0.75rem 0 1rem;
  font-size: 1.35rem;
}

.pricing-card__price strong {
  color: var(--text);
}

.features-list {
  list-style: disc;
  padding-left: 1.25rem;
}

.pricing-cta {
  display: grid;
  gap: 1rem;
  justify-items: center;
  margin-top: 1.5rem;
  text-align: center;
}

.pricing-cta p {
  margin: 0;
}
</style>
