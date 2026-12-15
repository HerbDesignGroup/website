<script setup lang="ts">
import { getVisibleProducts, services, siteConfig } from '~/data/site'

const visibleProducts = getVisibleProducts()

const serviceCards = services.map((service) => ({
  title: service.name,
  text: service.summary,
  bullets: service.deliverables.slice(0, 3),
  to: `/services/${service.slug}`,
  linkText: 'View service'
}))

const valueCards = siteConfig.values.map((value) => ({
  title: value.title,
  text: value.text
}))

const processCards = siteConfig.process.map((step, index) => ({
  title: step.title,
  text: step.text,
  step: index + 1
}))

useSeoMeta({
  title: 'Home',
  description: siteConfig.metaDescription,
  ogTitle: siteConfig.companyName,
  ogDescription: siteConfig.metaDescription
})
</script>

<template>
  <div>
    <HeroSection
      :eyebrow="`${siteConfig.location} · ${siteConfig.taglineShort}`"
      title="Consumer-focused digital products built to last"
      :intro="siteConfig.intro"
      :actions="[
        { label: 'Explore services', to: '#services' },
        { label: 'Get in touch', to: '/contact', variant: 'secondary' }
      ]"
    />

    <section id="products" class="section-block section-block--contrast">
      <div class="container">
        <SectionHeading
          eyebrow="Solutions in a box"
          title="Platforms you can launch without starting from scratch"
          intro="We take the pain out of growing your online presence by offering a simple, packaged experience.  With transparent up-front pricing, you can get started in no time while having full control over your content!"
          align="center"
        />
        <ProductShowcase :products="visibleProducts" />
      </div>
    </section>

    <section class="section-block">
      <div class="container editorial-split">
        <div class="editorial-split__copy">
          <SectionHeading
            eyebrow="Partnership"
            title="A steady partner for the work that matters"
            :intro="siteConfig.blurb"
          />
          <NuxtLink to="/contact" class="button button-primary">Start a conversation</NuxtLink>
        </div>
        <figure class="editorial-split__figure">
          <img src="/handshake.jpg" alt="A handshake representing partnership and trust." />
        </figure>
      </div>
    </section>

    <section class="section-block section-block--soft">
      <div class="container">
        <ManifestoBlock
          eyebrow="Our values"
          title="The way we work is just as important as what we build"
          intro="Every engagement is shaped by practical communication and a long-view mindset."
          :items="valueCards"
        />
      </div>
    </section>

    <section id="services" class="section-block">
      <div class="container">
        <SectionHeading
          eyebrow="Services"
          title="Support where your brand and infrastructure need it most"
          intro="From polished websites to custom internal tools, each service is designed to meet real business needs."
        />
        <FeatureGrid :items="serviceCards" :columns="2" variant="bento" />
      </div>
    </section>

    <section class="section-block">
      <div class="container cta-band">
        <div class="cta-band__copy">
          <SectionHeading
            eyebrow="No rush"
            title="Practical guidance without unnecessary pressure"
            intro="We would rather take the time to get it right than push you toward a quick finish that does not fit."
          />
        </div>
        <div class="cta-band__panel">
          <p>
            From first conversations through launch, the process stays collaborative, honest, and grounded in what will
            serve your business well over time.
          </p>
          <NuxtLink to="/contact" class="button button-secondary">Let's talk</NuxtLink>
        </div>
      </div>
    </section>

    <section class="section-block section-block--soft">
      <div class="container">
        <SectionHeading
          eyebrow="Process"
          title="A calmer path from idea to launch"
          intro="We keep the work grounded, realistic, and aligned with your goals from the first conversation onward."
        />
        <div class="process-rail">
          <article v-for="step in processCards" :key="step.title" class="process-step">
            <span class="process-step__number">{{ step.step }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>