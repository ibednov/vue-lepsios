# `@lepsios/vue`

Shared Vue 3 components and composables for Vite and Nuxt applications. This is a sibling package to `nuxt-lepsios`; it has no Nuxt dependency, and `nuxt-lepsios` does not depend on it.

The initial UI slice targets CRM screens: table framing and pagination, number fields, masked identifiers, pagination metadata, and sortable list helpers. Components accept localized labels from their callers.

The package exports Vue SFC and TypeScript source for host bundlers to compile. Consumers provide the peer dependencies listed in `package.json` and their own Tailwind theme tokens.

## Input appearances

The shared `Input` supports `wishimi` for a labeled 52px field and `wishimi-search` for a 52px search field. `FieldItem` applies the labeled appearance with `appearance: 'wishimi'`; `inputType: 'search'` selects the search treatment and its leading search icon. The matching primary action uses `Button` with `variant="wishimi"` and `size="wishimi"`.

```vue
<Input v-model="name" variant="wishimi" />
<Button variant="wishimi" size="wishimi">Continue</Button>
```

```ts
import { CrmDataTable, CrmNumberField, useNotify, useConfirmDialog } from '@lepsios/vue'
import { useSortable, moveArrayElement } from '@lepsios/vue'
```

## Analytics (Umami) and telemetry (GlitchTip)

Opt-in. Empty config is a silent no-op (no script, no SDK, no errors). Do not hardcode URLs or keys. `@sentry/vue` is an optional peer for GlitchTip.

### Vue / Vite

```ts
import { createApp } from 'vue'
import { LepsiosAnalytics, useAnalytics } from '@lepsios/vue'
import { router } from './router'

const app = createApp(App)
app.use(router)
app.use(LepsiosAnalytics, {
  umamiUrl: import.meta.env.VITE_UMAMI_URL,
  umamiWebsiteId: import.meta.env.VITE_UMAMI_WEBSITE_ID,
  glitchtipDsn: import.meta.env.VITE_GLITCHTIP_DSN,
  environment: import.meta.env.MODE,
  release: import.meta.env.VITE_RELEASE,
  tracesSampleRate: 0.1,
  enabled: true,
  router,
})
```

```vue
<script setup lang="ts">
const { track } = useAnalytics()
track('signup-button', { plan: 'newsletter' })
</script>

<template>
  <button v-track="'cta-click'">CTA</button>
  <button v-track="{ name: 'cta-click', data: { place: 'hero' } }">CTA</button>
</template>
```

### Nuxt (client plugin)

SSR-safe: the plugin never touches `window` on the server. In a Nuxt app, install it from a client plugin and read `runtimeConfig.public`:

```ts
// plugins/analytics.client.ts
import { LepsiosAnalytics } from '@lepsios/vue'
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(LepsiosAnalytics, { ...useRuntimeConfig().public, router: useRouter() })
})
```

| API | Notes |
|---|---|
| `useAnalytics().track(name, data?)` | Custom Umami event. No-op on the server, when DNT/GPC is on, or when Umami is not configured |
| `v-track="'event-name'"` | Click → `track('event-name')` |
| `v-track="{ name, data }"` | Click → `track(name, data)` |
| Umami script | Injected with `data-website-id`, `data-host-url`, `data-auto-track`, `data-do-not-track`. SPA navigations via the passed `router.afterEach` |
| GlitchTip | `@sentry/vue` init: DSN, environment, release, tracesSampleRate. `beforeSend` strips email, IP and user data. `sendDefaultPii: false` |

This package is not published to npm from this change. Tests: `bun run test` (`vitest run`).

## Optional CSS tokens

Copied from `nuxt-lepsios` (Nuxt layer still ships its own copies for `#layers/lepsios/...` imports). Vite consumers import via package exports:

```ts
import '@lepsios/vue/assets/css/term.css'
import '@lepsios/vue/assets/css/cosy.css'
import '@lepsios/vue/assets/css/landing.css'
import '@lepsios/vue/assets/css/landing-brutal.css'
```

| File | Role |
| --- | --- |
| `term.css` | MacosWindow / terminal chrome (`--lepsios-term-*`) |
| `cosy.css` | Warm editorial (`waify-*`) theme override |
| `landing.css` | Dark marketing palette (`--gp-*`) |
| `landing-brutal.css` | Light brutal marketing palette |

## Landing blocks

Reusable page sections are grouped under `src/components/landing` and exported
from `@lepsios/vue/components/landing` (or the package root). Product copy,
links, route behavior, and authenticated actions belong to the consuming app;
pass them as props or slots. Blocks use a light tone by default and accept
`tone="dark"` when needed.

```vue
<LandingStepsSection
  :items="steps"
  :title="copy.stepsTitle"
  :description="copy.stepsDescription"
>
  <template #eyebrow>{{ copy.stepsEyebrow }}</template>
</LandingStepsSection>

<LandingCallToAction :title="copy.ctaTitle" :description="copy.ctaDescription">
  <template #actions>
    <ProductSignupAction />
  </template>
</LandingCallToAction>
```

Available groups: `LandingHero`, `LandingNavbar`, `LandingFeatureGrid`,
`LandingStepsSection`, `LandingFaqSection`, `LandingCallToAction`, and
`LandingFooterSection`.

## Local development

The canonical source is this repository. Product repositories that build in isolated Docker contexts keep a synchronized vendored copy for reproducible builds.

## License

[PolyForm Noncommercial License 1.0.0](LICENSE). Free for noncommercial use; commercial use requires the author's written permission — contact via [alexbednov.dev](https://alexbednov.dev). See [CONTRIBUTING.md](CONTRIBUTING.md).
