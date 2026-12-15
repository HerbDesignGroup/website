export interface NavigationLink {
  label: string
  to: string
}

export interface NavigationGroup {
  label: string
  to?: string
  children?: NavigationLink[]
}

export interface ServiceDefinition {
  slug: string
  name: string
  summary: string
  description: string[]
  deliverables: string[]
}

export interface ProductDownload {
  label: string
  url: string
  size?: string
}

export interface ProductRelease {
  version: string
  name?: string
  publishedAt: string
  notes: string[]
  notesMarkdown?: string
  downloads: ProductDownload[]
}

export interface ProductReleaseSource {
  provider: 'github'
  owner: string
  repo: string
  latestAssetName?: string
}

export interface ProductFeatureImage {
  src: string
  alt: string
}

export interface ProductDocument {
  slug: string
  title: string
  summary: string
  to: string
  sourcePath?: string
  external?: boolean
}

export type ProductKind = 'software' | 'platform'

export interface ProductPricingPlan {
  name: string
  price: string
  period: string
  description: string
  optional?: boolean
}

export interface ProductDefinition {
  slug: string
  name: string
  tagline: string
  summary: string
  description: string[]
  kind?: ProductKind
  hidden?: boolean
  releaseFallbackTag?: string
  releaseSource?: ProductReleaseSource
  purchaseUrl?: string
  demoUrl?: string
  releases?: ProductRelease[]
  featureImage?: ProductFeatureImage
  features?: string[]
  featuresTitle?: string
  pricingIntro?: string
  pricingPlans?: ProductPricingPlan[]
  documents?: ProductDocument[]
}

export const siteConfig = {
  companyName: 'Herb Design Group',
  taglineShort: 'Custom websites & software',
  location: 'York, Pennsylvania',
  metaDescription:
    'Herb Design Group builds thoughtful websites and custom software for businesses in York, Pennsylvania and beyond.',
  intro:
    'Herb Design Group helps businesses build websites, search visibility, and software that is tailored to their needs.',
  blurb:
    'At Herb Design Group, we are passionate about providing top-quality service and solutions that provide the utmost satisfaction for our clients. Our full-trust approach is designed to help guide you on your journey to achieving your goals without pressuring you to get to the finish line as quickly as possible. Honesty, patience, and care are our core values from the moment we are introduced to each other to the moment of delivery.',
  colors: {
    primary: '#627254',
    accent: '#95A686'
  },
  navigation: [
    { label: 'Home', to: '/' },
    {
      label: 'Products',
      children: [
        // { label: 'Q Virtual Amp', to: '/products/q-virtual-amp' },
        { label: 'Tabletop', to: '/products/tabletop' },
        { label: 'Portfolio', to: '/products/portfolio' }
      ]
    },
    {
      label: 'Services',
      children: [
        { label: 'Website Development', to: '/services/websites' },
        { label: 'Hosting', to: '/services/hosting' },
        { label: 'SEO', to: '/services/seo' },
        { label: 'Custom Software', to: '/services/custom-software' }
      ]
    },
    { label: 'Contact', to: '/contact' }
  ] as NavigationGroup[],
  values: [
    {
      title: 'Honesty first',
      text: 'Clear expectations, straightforward recommendations, and practical guidance at every stage.'
    },
    {
      title: 'Patience in the process',
      text: 'Thoughtful work takes time. We move with purpose while giving ideas room to mature.'
    },
    {
      title: 'Care that shows',
      text: 'Every build is shaped around the people who will rely on it day after day.'
    }
  ],
  process: [
    {
      title: 'Listen well',
      text: 'We begin by learning what matters to your business, your customers, and your long-term goals.'
    },
    {
      title: 'Build deliberately',
      text: 'Design and development stay grounded in clarity, performance, and maintainability.'
    },
    {
      title: 'Support with confidence',
      text: 'Launch is the start of the relationship, not the end of it.'
    }
  ]
}

export const services: ServiceDefinition[] = [
  {
    slug: 'websites',
    name: 'Website Development',
    summary:
      'Design and development for brands that need a site that feels polished, dependable, and easy to grow.',
    description: [
      'Whether you need design, development, or both, we create websites that present your business clearly and leave room for growth.',
      'From the first planning conversation through launch, the goal is to make your online presence feel intentional and genuinely representative of your brand.'
    ],
    deliverables: [
      'Brand-aware visual design',
      'Responsive front-end development',
      'Content structure and page planning',
      'Maintainable foundations for future updates'
    ]
  },
  {
    slug: 'hosting',
    name: 'Hosting',
    summary:
      'Safe, reliable hosting that gives your website a steady place to live and keeps it available when customers need it.',
    description: [
      'A good website needs dependable infrastructure behind it. We help set up hosting that is stable, secure, and suited to how your business operates.',
      'The result is less guesswork, fewer surprises, and a site your customers can reach with confidence.'
    ],
    deliverables: [
      'Reliable deployment setup',
      'Ongoing hosting guidance',
      'Performance-minded configuration',
      'A practical home for your website'
    ]
  },
  {
    slug: 'seo',
    name: 'SEO',
    summary:
      'Audit and optimization work that helps your website earn visibility and stand out in the right searches.',
    description: [
      'SEO is about helping the right people find you at the right time. We review what is helping, what is getting in the way, and where clear improvements can be made.',
      'That includes content structure, technical fundamentals, and practical steps that support long-term visibility.'
    ],
    deliverables: [
      'Search visibility audits',
      'On-page optimization recommendations',
      'Technical SEO improvements',
      'Clear next steps and priorities'
    ]
  },
  {
    slug: 'custom-software',
    name: 'Custom Software',
    summary:
      'Purpose-built tools for businesses that need solutions extending well beyond a traditional website.',
    description: [
      'Some problems call for something more tailored than off-the-shelf software. We build focused solutions that fit your workflow and support the way your team actually works.',
      'The emphasis stays on usefulness, maintainability, and software that gives your business room to grow.'
    ],
    deliverables: [
      'Workflow-focused application planning',
      'Custom internal or customer-facing tools',
      'Thoughtful feature development',
      'Long-term maintainable codebases'
    ]
  }
]

export const products: ProductDefinition[] = [
  /*
  {
    slug: 'q-virtual-amp',
    name: 'Q Virtual Amp',
    tagline: 'A virtual practice amplifier and pedalboard for guitar',
    summary:
      'Q Virtual Amp is a virtual practice amplifier and pedalboard for guitar, built to help players dial in tone quickly and stay focused on playing.  Get the most out of your audio interface.',
    description: [
      'Q Virtual Amp gives guitarists a streamlined way to plug in, shape their tone, and practice without needing a room full of hardware.  Experiment with different effect chains with limitless possibilities to unlock your new sound.',
      'To get the most out of this software, pair it with your audio interface and ensure you have your device manufacturer\'s ASIO driver installed for a seamless experience with real-time playback.  Start rocking today!'
    ],
    releaseFallbackTag: 'v1.0.1',
    releaseSource: {
      provider: 'github',
      owner: 'HerbDesignGroup',
      repo: 'Q-Virtual-Amp',
      latestAssetName: 'QVirtualAmpInstaller.msi'
    },
    purchaseUrl: 'https://buy.polar.sh/polar_cl_hLOtuINmOuwO8riqMSce30BuQjiAF85qpcrRP0N8mf8',
    featureImage: {
      src: '/q-virtual-amp/q-virtual-amp-interface.png',
      alt: 'Screenshot of the Q Virtual Amp interface showing the pedalboard and controls.'
    },
    documents: [
      {
        slug: 'getting-started',
        title: 'Getting Started & Features Guide',
        summary: 'Learn the core controls, pedalboard workflow, and built-in tools included with Q Virtual Amp.',
        to: '/q-virtual-amp/getting-started',
        sourcePath: '/q-virtual-amp/getting-started.md'
      },
      {
        slug: 'end-user-license-agreement',
        title: 'End User License Agreement',
        summary: 'Review the license terms that govern installation, activation, refunds, and permitted use.',
        to: '/q-virtual-amp/end-user-license-agreement',
        sourcePath: '/q-virtual-amp/end-user-license-agreement.md'
      },
      {
        slug: 'privacy-policy',
        title: 'Privacy Policy',
        summary: 'See how Q Virtual Amp handles local data, licensing, and third-party services such as Polar.sh and GitHub.',
        to: '/q-virtual-amp/privacy-policy',
        sourcePath: '/q-virtual-amp/privacy-policy.md'
      },
      {
        slug: 'terms-of-service',
        title: 'Terms of Service',
        summary: 'Read the purchase, usage, refund, and legal terms that apply to Q Virtual Amp.',
        to: '/q-virtual-amp/terms-of-service',
        sourcePath: '/q-virtual-amp/terms-of-service.md'
      }
    ],
    releases: [
      {
        version: 'v1.0.1',
        name: 'v1.0.1, first release',
        publishedAt: '2026-04-05',
        notes: [
          'The initial release of Q Virtual Amp.'
        ],
        downloads: [
          {
            label: 'QVirtualAmpInstaller.msi',
            url: 'https://github.com/HerbDesignGroup/Q-Virtual-Amp/releases/download/v1.0.1/QVirtualAmpInstaller.msi',
            size: '5.39 MB'
          }
        ]
      }
    ]
  },
  */
  {
    slug: 'quantum-photoboom',
    hidden: true,
    name: 'Quantum Photoboom',
    tagline: 'RAW-capable photo editing with photobooks, precise adjustments, and flexible export',
    summary:
      'Quantum Photoboom is a robust desktop photo editor built for RAW files and common image formats. Organize work into photobooks, refine tone and color with a full editing toolkit, and export finished images locally without handing your photos off to the cloud.',
    description: [
      'Quantum Photoboom gives photographers a focused environment to import, review, and edit entire sets: a live preview, histogram-aware controls, masking, and a filmstrip that keeps every image in the photobook within reach.',
      'From global exposure and color grading to lens corrections, noise reduction, and batch-friendly export to JPEG, PNG, or WEBP, the app is designed for a fast, dependable workflow that stays on your machine. Download today and get started with your free 14-day free trial!  No sign up or credit card necessary!'
    ],
    releaseFallbackTag: 'v0.1.0',
    releaseSource: {
      provider: 'github',
      owner: 'HerbDesignGroup',
      repo: 'Quantum-Photoboom',
      latestAssetName: 'Quantum.Photoboom_0.1.0_x64-setup.exe'
    },
    purchaseUrl: 'https://buy.polar.sh/polar_cl_NDBVJEcDg86XesVQrWXKfQWigC5i6ewSbrYRx4WULaI',
    featureImage: {
      src: '/quantum-photoboom/quantum-photoboom-interface.png',
      alt: 'Screenshot of the Quantum Photoboom interface showing the editing sidebar, main preview, and filmstrip.'
    },
    documents: [
      {
        slug: 'getting-started',
        title: 'Getting Started & Features Guide',
        summary:
          'Learn the layout, menus, export options, cropping workflow, and adjustment tools available in Quantum Photoboom.',
        to: '/quantum-photoboom/getting-started',
        sourcePath: '/quantum-photoboom/getting-started.md'
      },
      {
        slug: 'end-user-license-agreement',
        title: 'End User License Agreement',
        summary: 'Review the license terms that govern installation, activation, refunds, and permitted use.',
        to: '/quantum-photoboom/end-user-license-agreement',
        sourcePath: '/quantum-photoboom/end-user-license-agreement.md'
      },
      {
        slug: 'privacy-policy',
        title: 'Privacy Policy',
        summary:
          'See how Quantum Photoboom handles local photobooks and edits, licensing, and third-party services such as Polar.sh and GitHub.',
        to: '/quantum-photoboom/privacy-policy',
        sourcePath: '/quantum-photoboom/privacy-policy.md'
      },
      {
        slug: 'terms-of-service',
        title: 'Terms of Service',
        summary: 'Read the purchase, usage, refund, and legal terms that apply to Quantum Photoboom.',
        to: '/quantum-photoboom/terms-of-service',
        sourcePath: '/quantum-photoboom/terms-of-service.md'
      }
    ],
    releases: [
      {
        version: 'v0.1.0',
        name: 'v0.1.0, first release',
        publishedAt: '2026-05-15',
        notes: ['The initial release of Quantum Photoboom.'],
        downloads: [
          {
            label: 'Quantum.Photoboom_0.1.0_x64-setup.exe',
            url: 'https://github.com/HerbDesignGroup/Quantum-Photoboom/releases/download/v0.1.0/Quantum.Photoboom_0.1.0_x64-setup.exe',
            size: '9.04 MB'
          }
        ]
      }
    ]
  },
  {
    slug: 'tabletop',
    kind: 'platform',
    name: 'Tabletop',
    tagline: 'Get up and running in no time with a sleek, professional website for your restaurant.  Tabletop is stocked with everything your restaurant needs in a website, be it menus, reservations, or analytics.',
    summary:
      'Tabletop helps restaurant owners launch and manage a professional web presence without a long build cycle. Connect your domain, keep your menu current, and give guests clear paths to order, reach out, or request a table.',
    description: [
      'Running a restaurant leaves little time for website upkeep. Tabletop bundles hosting, backups, and a visual editor so your site stays live and easy to update while you focus on service. Whether you run a neighborhood bistro, a catering company, or a fine dining room, Tabletop is ready to make your website work for you.'
    ],
    demoUrl: 'https://tabletop-demo.herbdesigngroup.com',
    featureImage: {
      src: '/tabletop/tabletop-interface.png',
      alt: 'Screenshot of the Tabletop platform showing the website editor and content management tools.'
    },
    featuresTitle: 'Built for busy restaurant teams',
    features: [
      'Web hosting included. Connect your domain and you are live.',
      'Built-in content management with menu import and export.',
      'Links to third-party providers like DoorDash and Toast.',
      'Contact form for customer outreach, ideal for catering inquiries.',
      'Optional reservations: request workflows, guest tracking, and a management dashboard for fine dining teams.',
      'Optional analytics: traffic, page visits, and content engagement metrics.'
    ],
    pricingIntro:
      'Hosting is required to run your site. Add reservations and analytics whenever they make sense for your business.',
    pricingPlans: [
      {
        name: 'Hosting',
        price: '$29.00',
        period: 'month',
        description:
          'Core Tabletop platform access, website hosting, and visual content editor. Backups included.'
      },
      {
        name: 'Reservations',
        price: '$19.00',
        period: 'month',
        description:
          'Enables reservation request functionality, guest tracking, and a management dashboard.',
        optional: true
      },
      {
        name: 'Analytics',
        price: '$5.00',
        period: 'month',
        description:
          'Enables visitor traffic tracking, page visits, and user engagement metrics.',
        optional: true
      }
    ]
  },
  {
    slug: 'portfolio',
    kind: 'platform',
    name: 'Portfolio',
    tagline: 'For artists and creatives building their professional profile, Portfolio is the perfect way to easily showcase your work.  Build your own galleries, connect with your audience, and get started in no time!',
    summary:
      'Portfolio helps artists and creatives put their work online without a months-long custom build. Connect your domain, organize your galleries, and give visitors a simple way to explore what you make and reach out.',
    description: [
      'Showing your work online should not require learning web design or wrangling plugins. Portfolio gives painters, photographers, illustrators, and other creatives a ready-made site with the pages galleries need, plus a content editor so you can make it yours.',
      'Most pages are optional, so your site stays as simple or as full as you want. Whether you are building a first portfolio or refreshing an older one, Portfolio keeps the focus on your work while you stay in control of what goes live.'
    ],
    demoUrl: 'https://photography.quintinherb.net',
    featuresTitle: 'Built for artists and creatives',
    features: [
      'Web hosting included. Connect your domain and you are live.',
      'Content management for your pages, galleries, fonts, colors, and navigation.',
      'Optional splash page to greet visitors before they enter the site.',
      'Organize work into galleries with titles, descriptions, and featured thumbnails.',
      'Contact form with built-in spam protection. Submissions appear in your dashboard.',
      'Link to your shop on Etsy, Redbubble, or another platform.',
      'Link to your various social media profiles easily.'
    ],
    pricingIntro:
      'Hosting is required to run your site. Add daily backups and analytics when you want extra protection and insight into how people find your work.',
    pricingPlans: [
      {
        name: 'Hosting',
        price: '$14.00',
        period: 'month',
        description:
          'Core Portfolio platform access, website hosting, and visual content editor.'
      },
      {
        name: 'Daily Backups & Analytics',
        price: '$5.00',
        period: 'month',
        description:
          'Daily backups for peace of mind plus visitor analytics in your dashboard.',
        optional: true
      }
    ],
    documents: [
      {
        slug: 'features-and-customizations',
        title: 'Features & Customizations',
        summary:
          'An overview of available pages, gallery options, and site-wide customizations in Portfolio.',
        to: '/portfolio/Features_and_Customizations.pdf',
        external: true
      }
    ]
  }
]

export const serviceSlugs = services.map((service) => `/services/${service.slug}`)
export const productSlugs = products.map((product) => `/products/${product.slug}`)
export const productDocumentRoutes = products.flatMap(
  (product) => product.documents?.filter((document) => !document.external).map((document) => document.to) ?? []
)

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug)
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getVisibleProducts() {
  return products.filter((product) => !product.hidden)
}

export function getQvaDocumentBySlug(slug: string) {
  return products
    .find((product) => product.slug === 'q-virtual-amp')
    ?.documents?.find((document) => document.slug === slug)
}

export function getQuantumPhotoboomDocumentBySlug(slug: string) {
  return products
    .find((product) => product.slug === 'quantum-photoboom')
    ?.documents?.find((document) => document.slug === slug)
}
