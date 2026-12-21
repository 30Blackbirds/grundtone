<script setup lang="ts">
  import { ref, computed, onMounted, onUnmounted } from 'vue';
  import { people } from '../../../../fixtures/rockfaker';
  import BlogPage from './pages/BlogPage.vue';
  import BlogPostPage from './pages/BlogPostPage.vue';
  import ShopPage from './pages/ShopPage.vue';
  import ProductPage from './pages/ProductPage.vue';
  import SignupPage from './pages/SignupPage.vue';
  import LoginPage from './pages/LoginPage.vue';
  import CheckoutPage from './pages/CheckoutPage.vue';
  import {
    GTAlert,
    GTAnchorLinks,
    GTBadge,
    GTBreadcrumb,
    GTButton,
    GTCard,
    GTAccordion,
    GTAccordionItem,
    GTAddressInput,
    GTCookieMessage,
    GTDateInput,
    GTDetails,
    GTIcon,
    GTInput,
    GTSelect,
    GTSlider,
    GTCarousel,
    GTCarouselSlide,
    GTChartContainer,
    GTChartLegend,
    GTErrorPage,
    GTSummaryList,
    GTSummaryItem,
    GTTable,
    GTTabs,
    GTTabPanel,
    GTToggle,
    GTSkipLink,
    GTSpinner,
    GTModal,
    GTOverflowMenu,
    GTSearchField,
    GTTag,
    GTTextarea,
    GTCheckbox,
    GTCheckboxGroup,
    GTRadioGroup,
    GTToastContainer,
    GTTooltip,
    useTheme,
    useField,
    useFormValidation,
    required,
    email,
    minLength,
    useToast,
  } from '@grundtone/vue';
  import { iconRegistry } from '@grundtone/icons';

  const { isDark, mode, setMode, toggleMode } = useTheme();
  const toast = useToast();
  const showModal = ref(false);
  const showPersistentModal = ref(false);
  const darkToggle = computed({
    get: () => isDark.value,
    set: () => toggleMode(),
  });

  const showDismissible = ref(true);
  const showCookie = ref(true);
  const sliderValue = ref(60);
  const sliderRange = ref<[number, number]>([200, 800]);
  const searchQuery = ref('');
  const textareaValue = ref('');
  const radioValue = ref('');
  const checkboxValues = ref<string[]>([]);
  const acceptTerms = ref(false);
  const isLoading = ref(false);
  const toggleValue = ref(false);
  const toggleDisabled = ref(true);
  const inputValue = ref('');
  const emailValue = ref('');
  const errorValue = ref('');
  const dateValue = ref({ day: '', month: '', year: '' });
  const addressValue = ref('');
  const roadValue = ref('');
  const tableSelected = ref<number[]>([]);
  const tableColumns = [
    { key: 'name', label: 'Navn', sortable: true },
    { key: 'role', label: 'Rolle' },
    { key: 'salary', label: 'Løn', numeric: true, sortable: true },
  ];
  const tableRows = [
    { name: people[0].fullName, role: 'Designer', salary: 42000 },
    { name: people[1].fullName, role: 'Developer', salary: 48000 },
    { name: people[2].fullName, role: 'Manager', salary: 55000 },
  ];

  // Validation demo
  const nameField = useField({
    validators: [
      required('Name is required'),
      minLength(2, 'At least 2 characters'),
    ],
  });
  const emailField = useField({
    validators: [required('Email is required'), email()],
    validateOn: 'blur',
  });
  const form = useFormValidation({ name: nameField, email: emailField });

  const formResult = ref('');
  function onValidationSubmit() {
    if (!form.validateAll()) {
      formResult.value = 'Validation failed';
      return;
    }
    formResult.value = `Valid! Name: ${nameField.value.value}, Email: ${emailField.value.value}`;
  }

  function simulateLoad() {
    isLoading.value = true;
    setTimeout(() => {
      isLoading.value = false;
    }, 2000);
  }

  // Simple hash router
  const page = ref('playground');
  function updatePage() {
    const hash = window.location.hash;
    if (hash.match(/^#\/blog\/\d/)) page.value = 'blog-post';
    else if (hash.startsWith('#/blog')) page.value = 'blog';
    else if (hash.match(/^#\/shop\/\d/)) page.value = 'product';
    else if (hash.startsWith('#/shop')) page.value = 'shop';
    else if (hash === '#/checkout') page.value = 'checkout';
    else if (hash === '#/signup') page.value = 'signup';
    else if (hash === '#/login') page.value = 'login';
    else page.value = 'playground';
  }
  onMounted(() => {
    updatePage();
    window.addEventListener('hashchange', updatePage);
  });
  onUnmounted(() => {
    window.removeEventListener('hashchange', updatePage);
  });
</script>

<template>
  <GTSkipLink>Spring til indhold</GTSkipLink>

  <header class="header">
    <a href="#/">Grundtone</a>
    <nav>
      <a href="#/" :aria-current="page === 'playground' ? 'page' : undefined"
        >Playground</a
      >
      <a
        href="#/blog"
        :aria-current="
          page === 'blog' || page === 'blog-post' ? 'page' : undefined
        "
        >Blog</a
      >
      <a
        href="#/shop"
        :aria-current="
          page === 'shop' || page === 'product' ? 'page' : undefined
        "
        >Shop</a
      >
      <a href="#/signup" :aria-current="page === 'signup' ? 'page' : undefined"
        >Tilmeld</a
      >
    </nav>
  </header>

  <BlogPage v-if="page === 'blog'" />
  <BlogPostPage v-else-if="page === 'blog-post'" />
  <ShopPage v-else-if="page === 'shop'" />
  <ProductPage v-else-if="page === 'product'" />
  <CheckoutPage v-else-if="page === 'checkout'" />
  <SignupPage v-else-if="page === 'signup'" />
  <LoginPage v-else-if="page === 'login'" />

  <div v-else class="container py-6">
    <h1 class="mb-6">Grundtone Vue Playground</h1>

    <div class="grid-sidebar-left items-start">
      <aside class="sticky-top">
        <GTAnchorLinks
          :items="[
            { label: 'Theme mode', href: '#pg-theme' },
            { label: 'Accordion', href: '#pg-accordion' },
            { label: 'Alert', href: '#pg-alert' },
            { label: 'Badge', href: '#pg-badge' },
            { label: 'Breadcrumb', href: '#pg-breadcrumb' },
            { label: 'Card', href: '#pg-card' },
            { label: 'Details', href: '#pg-details' },
            { label: 'Button', href: '#pg-button' },
            { label: 'Icons', href: '#pg-icons' },
            { label: 'Date Input', href: '#pg-date-input' },
            { label: 'Input', href: '#pg-input' },
            { label: 'Select', href: '#pg-select' },
            { label: 'Error Page', href: '#pg-error' },
            { label: 'Chart', href: '#pg-chart' },
            { label: 'Carousel', href: '#pg-carousel' },
            { label: 'Summary List', href: '#pg-summary-list' },
            { label: 'Table', href: '#pg-table' },
            { label: 'Tabs', href: '#pg-tabs' },
            { label: 'Address Input', href: '#pg-address' },
            { label: 'Toggle', href: '#pg-toggle' },
            { label: 'Spinner', href: '#pg-spinner' },
            { label: 'Modal', href: '#pg-modal' },
            { label: 'Tag', href: '#pg-tag' },
            { label: 'Search Field', href: '#pg-search' },
            { label: 'Overflow Menu', href: '#pg-overflow' },
            { label: 'Tooltip', href: '#pg-tooltip' },
            { label: 'Toast', href: '#pg-toast' },
            { label: 'Radio & Checkbox', href: '#pg-choice' },
          ]"
        />
      </aside>

      <main id="main">
        <section class="mb-6">
          <h2 id="pg-theme" style="scroll-margin-top: 1rem">Theme mode</h2>
          <div class="flex flex-wrap items-center gap-2">
            <GTToggle v-model="darkToggle" label="Dark mode" />
            <div class="flex gap-2">
              <GTButton
                size="sm"
                :variant="mode === 'light' ? 'primary' : 'outlined'"
                @click="setMode('light')"
              >
                Light
              </GTButton>
              <GTButton
                size="sm"
                :variant="mode === 'dark' ? 'primary' : 'outlined'"
                @click="setMode('dark')"
              >
                Dark
              </GTButton>
              <GTButton
                size="sm"
                :variant="mode === 'auto' ? 'primary' : 'outlined'"
                @click="setMode('auto')"
              >
                Auto
              </GTButton>
            </div>
          </div>
        </section>

        <GTCookieMessage
          v-if="showCookie"
          heading="Vi bruger cookies"
          reject-label="Afvis alle"
          settings-label="Cookie-indstillinger"
          @accept="showCookie = false"
          @reject="showCookie = false"
        >
          <p>
            Vi bruger cookies til statistik og personalisering.
            <a href="#">Læs mere</a>.
          </p>
          <template #settings>
            <div class="flex flex-col gap-2">
              <GTToggle v-model="toggleValue" label="Statistik" />
              <GTToggle v-model="toggleDisabled" label="Marketing" />
            </div>
          </template>
        </GTCookieMessage>

        <GTButton
          v-if="!showCookie"
          variant="primary"
          size="sm"
          aria-label="Cookie-indstillinger"
          style="position: fixed; bottom: 1rem; left: 1rem; z-index: 1030"
          @click="showCookie = true"
        >
          <GTIcon name="cookie" size="sm" />
        </GTButton>

        <section class="mb-6">
          <h2 id="pg-accordion" style="scroll-margin-top: 1rem">Accordion</h2>
          <h3>Default</h3>
          <GTAccordion>
            <GTAccordionItem heading="Hvad er design tokens?">
              <p>Navngivne værdier for farver, spacing, typografi og mere.</p>
            </GTAccordionItem>
            <GTAccordionItem heading="Dark mode?" :open="true">
              <p>Ja — via CSS custom properties.</p>
            </GTAccordionItem>
          </GTAccordion>
          <h3>Bordered</h3>
          <GTAccordion variant="bordered">
            <GTAccordionItem heading="Konfiguration">
              <p>Via <code>defineGrundtoneConfig()</code>.</p>
            </GTAccordionItem>
            <GTAccordionItem heading="Prefix-system">
              <p>Alle klasser prefixes med <code>gt-</code>.</p>
            </GTAccordionItem>
          </GTAccordion>
          <h3>Card</h3>
          <GTAccordion variant="card">
            <GTAccordionItem heading="Vue 3">
              <p>Fuld komponentbibliotek med Composition API.</p>
            </GTAccordionItem>
            <GTAccordionItem heading="React Native">
              <p>Native komponenter med tema-provider.</p>
            </GTAccordionItem>
          </GTAccordion>
        </section>

        <section class="mb-6">
          <h2 id="pg-alert" style="scroll-margin-top: 1rem">Alert</h2>
          <div class="flex flex-col gap-2">
            <GTAlert variant="info" icon="info-circle">
              <p>This is an informational message.</p>
            </GTAlert>
            <GTAlert variant="success" icon="check-circle">
              <p>Your changes have been saved.</p>
            </GTAlert>
            <GTAlert
              variant="warning"
              icon="alert-triangle"
              heading="Attention"
            >
              <p>Your session will expire in 5 minutes.</p>
            </GTAlert>
            <GTAlert variant="error" icon="alert-circle" heading="Form errors">
              <p>Please fix the errors before submitting.</p>
            </GTAlert>
            <GTAlert
              v-if="showDismissible"
              variant="info"
              icon="info-circle"
              dismissible
              @dismiss="showDismissible = false"
            >
              <p>This alert can be dismissed.</p>
            </GTAlert>
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-badge" style="scroll-margin-top: 1rem">Badge</h2>
          <div class="flex flex-wrap items-center gap-2">
            <GTBadge variant="neutral">Neutral</GTBadge>
            <GTBadge variant="info">Information</GTBadge>
            <GTBadge variant="success">Godkendt</GTBadge>
            <GTBadge variant="warning">Afventer</GTBadge>
            <GTBadge variant="error">Afvist</GTBadge>
          </div>
          <h3>With dot</h3>
          <div class="flex flex-wrap items-center gap-2">
            <GTBadge variant="success" dot>Aktiv</GTBadge>
            <GTBadge variant="warning" dot>Afventer</GTBadge>
            <GTBadge variant="error" dot>Offline</GTBadge>
            <GTBadge variant="info" dot>I gang</GTBadge>
            <GTBadge variant="neutral" dot>Kladde</GTBadge>
          </div>
          <h3>With icon</h3>
          <div class="flex flex-wrap items-center gap-2">
            <GTBadge variant="success" icon="check">Bekræftet</GTBadge>
            <GTBadge variant="error" icon="close">Fjernet</GTBadge>
          </div>
          <h3>Sizes</h3>
          <div class="flex flex-wrap items-center gap-2">
            <GTBadge size="sm">Small</GTBadge>
            <GTBadge size="md">Medium</GTBadge>
            <GTBadge size="sm" variant="success" dot>Small dot</GTBadge>
            <GTBadge size="md" variant="success" dot>Medium dot</GTBadge>
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-breadcrumb" style="scroll-margin-top: 1rem">Breadcrumb</h2>
          <div class="flex flex-col gap-2">
            <GTBreadcrumb
              :items="[
                { label: 'Home', href: '/' },
                { label: 'Blog', href: '/blog' },
                { label: 'Current Post' },
              ]"
            />
            <GTBreadcrumb
              separator="→"
              :items="[
                { label: 'Dashboard', href: '/dashboard' },
                { label: 'Settings', href: '/settings' },
                { label: 'Profile' },
              ]"
            />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-card" style="scroll-margin-top: 1rem">Card</h2>

          <!-- Row 1: 3-col grid — variants -->
          <div class="grid grid-cols-3 gap-4">
            <GTCard
              title="Design Tokens"
              subheading="Guide"
              image="/placeholder-640x360.png"
              image-alt="Placeholder"
            >
              <p>Learn how design tokens power the entire Grundtone system.</p>
            </GTCard>
            <GTCard
              nav
              href="#"
              title="Getting Started"
              subheading="Documentation"
              image="/placeholder-640x360.png"
              image-alt="Placeholder"
            >
              <p>Set up Grundtone in your project in under 5 minutes.</p>
            </GTCard>
            <GTCard variant="bordered" title="Bordered Card">
              <p>A card with a subtle border instead of elevation.</p>
              <template #footer>
                <a href="#">Read more</a>
              </template>
            </GTCard>
          </div>

          <!-- Row 2: 2-col — flat + with buttons -->
          <div class="grid grid-cols-2 gap-4 mt-4">
            <GTCard variant="flat" title="Flat Card" subheading="Minimal">
              <p>No background, no border — just structure and spacing.</p>
            </GTCard>
            <GTCard
              title="Introduction to Design Tokens"
              subheading="Course"
              image="/placeholder-640x360.png"
              image-alt="Course image"
            >
              <p>
                Learn the fundamentals of design tokens and how to apply them.
              </p>
              <template #footer>
                <div class="flex gap-xs">
                  <GTButton size="sm" variant="primary">Enrol</GTButton>
                  <GTButton size="sm" variant="outlined" as="a" href="#"
                    >Read more</GTButton
                  >
                </div>
              </template>
            </GTCard>
          </div>

          <!-- Row 3: Full-width horizontal -->
          <div class="mt-4">
            <GTCard
              horizontal
              title="Horizontal Layout"
              subheading="Feature"
              image="/placeholder-400x300.png"
              image-alt="Placeholder"
            >
              <p>Image on the left, content on the right.</p>
            </GTCard>
          </div>

          <!-- Row 4: 3-col grid — article cards with meta -->
          <div class="grid grid-cols-3 gap-4 mt-4">
            <GTCard
              nav
              href="#"
              title="Design Tokens in Practice"
              image="/placeholder-640x360.png"
              image-alt="Article image"
            >
              <div class="meta text-sm text-secondary">
                <GTBadge size="sm" variant="info">Design</GTBadge>
                <time>1 March 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>6 min read</span>
              </div>
              <p>How to leverage design tokens across platforms.</p>
            </GTCard>
            <GTCard
              nav
              href="#"
              title="Building Accessible Components"
              image="/placeholder-640x360.png"
              image-alt="Article image"
            >
              <div class="meta text-sm text-secondary">
                <GTBadge size="sm" variant="success">A11y</GTBadge>
                <time>15 February 2026</time>
                <span aria-hidden="true">&middot;</span>
                <span>4 min read</span>
              </div>
              <p>Best practices for WCAG-compliant component libraries.</p>
            </GTCard>
            <GTCard
              nav
              external
              href="https://example.com"
              title="External Resource"
            >
              <div class="meta text-sm text-secondary">
                <GTBadge size="sm" variant="warning">External</GTBadge>
              </div>
              <p>Opens in a new tab with noopener noreferrer.</p>
            </GTCard>
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-details" style="scroll-margin-top: 1rem">Details</h2>
          <div class="flex flex-col gap-4">
            <GTDetails summary="Hvad er design tokens?">
              <p>
                Design tokens er navngivne værdier for farver, spacing,
                typografi og mere. De sikrer konsistens på tværs af platforme.
              </p>
            </GTDetails>
            <GTDetails variant="subtle" summary="Læs mere om theming">
              <p>
                Tema-switching sker via CSS custom properties. Alle farver
                defineres som semantiske tokens.
              </p>
            </GTDetails>
            <GTDetails
              variant="card"
              summary="Har jeg brug for @grundtone/core?"
            >
              <p>
                Ja — core indeholder TypeScript-typer, theme-presets, og
                ikonregistryet. Alle andre pakker afhænger af core.
              </p>
            </GTDetails>
            <GTDetails
              variant="card"
              summary="Kan jeg bruge Grundtone med Nuxt?"
            >
              <p>
                <code>@grundtone/nuxt</code> modulet auto-importerer komponenter
                og injicerer design-system CSS automatisk.
              </p>
            </GTDetails>
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-button" style="scroll-margin-top: 1rem">Button</h2>
          <div class="flex flex-wrap items-center gap-2">
            <GTButton variant="primary">Primary</GTButton>
            <GTButton variant="secondary">Secondary</GTButton>
            <GTButton variant="outlined">Outlined</GTButton>
            <GTButton variant="negative">Negative</GTButton>
            <GTButton variant="unstyled">Unstyled</GTButton>
          </div>
        </section>

        <section class="mb-6">
          <h3>Sizes</h3>
          <div class="flex flex-wrap items-center gap-2">
            <GTButton size="sm">Small</GTButton>
            <GTButton size="md">Medium</GTButton>
            <GTButton size="lg">Large</GTButton>
          </div>
        </section>

        <section class="mb-6">
          <h3>Rounded</h3>
          <div class="flex flex-wrap items-center gap-2">
            <GTButton rounded="none">none</GTButton>
            <GTButton rounded="sm">sm</GTButton>
            <GTButton>md (default)</GTButton>
            <GTButton rounded="lg">lg</GTButton>
            <GTButton rounded="full">full</GTButton>
          </div>
        </section>

        <section class="mb-6">
          <h3>States</h3>
          <div class="flex flex-wrap items-center gap-2">
            <GTButton disabled>Disabled</GTButton>
            <GTButton :loading="isLoading" @click="simulateLoad">
              {{ isLoading ? 'Saving...' : 'Click to load' }}
            </GTButton>
            <GTButton block>Block (full width)</GTButton>
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-icons" style="scroll-margin-top: 1rem">Icons</h2>
          <div class="flex flex-wrap items-center gap-2">
            <GTIcon
              v-for="name in Object.keys(iconRegistry)"
              :key="name"
              :name="name"
            />
          </div>
        </section>

        <section class="mb-6">
          <h3>Icon sizes</h3>
          <div class="flex flex-wrap items-center gap-2">
            <GTIcon name="check" size="xs" />
            <GTIcon name="check" size="sm" />
            <GTIcon name="check" size="md" />
            <GTIcon name="check" size="lg" />
            <GTIcon name="check" size="xl" />
            <GTIcon name="check" size="2xl" />
          </div>
        </section>

        <section class="mb-6">
          <h3>Button with icon</h3>
          <div class="flex flex-wrap items-center gap-2">
            <GTButton variant="primary">
              <GTIcon name="check" size="sm" /> Confirm
            </GTButton>
            <GTButton variant="negative">
              <GTIcon name="close" size="sm" /> Delete
            </GTButton>
            <GTButton variant="outlined">
              <GTIcon name="search" size="sm" /> Search
            </GTButton>
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-date-input" style="scroll-margin-top: 1rem">Date Input</h2>
          <div class="flex flex-col gap-4">
            <GTDateInput
              v-model="dateValue"
              label="Fødselsdato"
              help-text="For eksempel: 27 03 1990"
              autocomplete="bday"
              required
            />
            <p class="body-text-sm text-secondary">
              Value: {{ dateValue.day }}/{{ dateValue.month }}/{{
                dateValue.year
              }}
            </p>
          </div>
          <h3>Sizes</h3>
          <div class="flex flex-col gap-2">
            <GTDateInput v-model="dateValue" label="Small" size="sm" />
            <GTDateInput v-model="dateValue" label="Medium" size="md" />
            <GTDateInput v-model="dateValue" label="Large" size="lg" />
          </div>
          <h3>Error state</h3>
          <GTDateInput
            v-model="dateValue"
            label="Startdato"
            error-text="Datoen kan ikke være i fremtiden"
          />
          <h3>Disabled</h3>
          <GTDateInput
            :model-value="{ day: '01', month: '01', year: '2020' }"
            label="Oprettelsesdato"
            disabled
          />
        </section>

        <section class="mb-6">
          <h2 id="pg-input" style="scroll-margin-top: 1rem">Input</h2>
          <div class="flex flex-col gap-2">
            <GTInput v-model="inputValue" size="sm" placeholder="Small input" />
            <GTInput
              v-model="inputValue"
              size="md"
              placeholder="Medium input"
            />
            <GTInput v-model="inputValue" size="lg" placeholder="Large input" />
          </div>
        </section>

        <section class="mb-6">
          <h3>Input with label &amp; help</h3>
          <div class="flex flex-col gap-2">
            <GTInput
              v-model="inputValue"
              label="Full name"
              :placeholder="people[0].fullName"
              help-text="Enter your full legal name"
              required
            />
            <GTInput
              v-model="emailValue"
              type="email"
              label="Email"
              :placeholder="people[0].email"
              autocomplete="email"
            />
          </div>
        </section>

        <section class="mb-6">
          <h3>Input states</h3>
          <div class="flex flex-col gap-2">
            <GTInput label="Disabled" disabled model-value="Cannot edit" />
            <GTInput label="Readonly" readonly model-value="Read only value" />
            <GTInput
              v-model="errorValue"
              label="With error"
              error-text="This field is required"
              placeholder="Type something..."
            />
          </div>
        </section>

        <section class="mb-6">
          <h3>Prefix &amp; suffix</h3>
          <div class="flex flex-col gap-2">
            <GTInput
              label="Amount"
              prefix="kr."
              placeholder="0,00"
              help-text="Enter amount in DKK"
            />
            <GTInput label="Weight" suffix="kg" placeholder="0" type="number" />
          </div>
        </section>

        <section class="mb-6">
          <h3>Field widths</h3>
          <div class="flex flex-col gap-2">
            <GTInput label="Postal code" :char-width="4" placeholder="8000" />
            <GTInput label="Phone" :char-width="8" placeholder="12345678" />
            <GTInput label="Street" :char-width="27" placeholder="Vestergade" />
            <GTInput label="Short" width="xs" placeholder="16rem" />
            <GTInput label="Medium" width="m" placeholder="32rem (default)" />
          </div>
        </section>

        <section class="mb-6">
          <h3>Optional fields</h3>
          <div class="flex flex-col gap-2">
            <GTInput label="Name" :placeholder="people[0].fullName" required />
            <GTInput
              label="Phone"
              optional-label="(valgfrit)"
              placeholder="12345678"
              type="tel"
            />
          </div>
        </section>

        <section class="mb-6">
          <h3>Input rounded</h3>
          <div class="flex flex-col gap-2">
            <GTInput rounded="none" placeholder="none" />
            <GTInput rounded="sm" placeholder="sm" />
            <GTInput placeholder="md (default)" />
            <GTInput rounded="full" placeholder="full" />
          </div>
        </section>

        <section class="mb-6">
          <h3>Input types</h3>
          <div class="flex flex-col gap-2">
            <GTInput
              type="password"
              label="Password"
              placeholder="Enter password"
            />
            <GTInput type="search" label="Search" placeholder="Search..." />
            <GTInput type="number" label="Amount" placeholder="0" />
          </div>
        </section>

        <section class="mb-6">
          <h3>Validation (useField + useFormValidation)</h3>
          <form
            class="flex flex-col gap-2"
            @submit.prevent="onValidationSubmit"
          >
            <GTInput
              v-model="nameField.value.value"
              :error-text="nameField.errorText.value"
              v-on="nameField.handlers"
              label="Name"
              placeholder="Enter your name"
              required
            />
            <GTInput
              v-model="emailField.value.value"
              :error-text="emailField.errorText.value"
              v-on="emailField.handlers"
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
            />
            <div class="flex flex-wrap items-center gap-2">
              <GTButton type="submit" variant="primary">Submit</GTButton>
              <GTButton
                type="button"
                variant="outlined"
                @click="form.resetAll()"
                >Reset</GTButton
              >
            </div>
            <p v-if="formResult">{{ formResult }}</p>
          </form>
        </section>

        <section class="mb-6">
          <h2 id="pg-select" style="scroll-margin-top: 1rem">Select</h2>
          <div class="flex flex-col gap-4">
            <GTSelect
              label="Region"
              :options="[
                { value: 'hovedstaden', label: 'Hovedstaden' },
                { value: 'midtjylland', label: 'Midtjylland' },
                { value: 'nordjylland', label: 'Nordjylland' },
                { value: 'sjaelland', label: 'Sjælland' },
                { value: 'syddanmark', label: 'Syddanmark' },
              ]"
              required
            />
            <GTSelect
              label="Region"
              :options="[{ value: 'hovedstaden', label: 'Hovedstaden' }]"
              error-text="Du skal vælge en region"
              required
            />
            <GTSelect
              label="Land"
              :options="[
                {
                  label: 'Norden',
                  options: [
                    { value: 'dk', label: 'Danmark' },
                    { value: 'se', label: 'Sverige' },
                    { value: 'no', label: 'Norge' },
                  ],
                },
                {
                  label: 'Baltikum',
                  options: [
                    { value: 'ee', label: 'Estland' },
                    { value: 'lv', label: 'Letland' },
                  ],
                },
              ]"
              placeholder="Vælg land..."
            />
            <GTSelect
              label="Disabled"
              :options="[{ value: 'a', label: 'Option A' }]"
              model-value="a"
              disabled
            />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-slider" style="scroll-margin-top: 1rem">Slider</h2>
          <div class="flex flex-col gap-4" style="max-width: 400px">
            <GTSlider v-model="sliderValue" label="Volumen" show-value />
            <GTSlider
              v-model="sliderRange"
              :min="0"
              :max="1000"
              :step="50"
              range
              label="Pris (kr)"
              show-value
            />
            <GTSlider :model-value="40" label="Disabled" show-value disabled />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-error" style="scroll-margin-top: 1rem">Error Page</h2>
          <div
            style="
              border: 1px solid var(--color-border-light);
              border-radius: var(--radius-lg);
              overflow: hidden;
            "
          >
            <GTErrorPage :code="404" :show-home-link="false" />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-chart" style="scroll-margin-top: 1rem">Chart</h2>
          <GTChartContainer
            :config="{
              a: { label: 'Serie A', color: 'var(--chart-1)' },
              b: { label: 'Serie B', color: 'var(--chart-2)' },
            }"
            aria-label="Demo chart"
            style="max-width: 400px"
          >
            <div class="chart__header">
              <p class="chart__title">Kvartalsdata</p>
              <p class="chart__description">Q1 – Q4 2026</p>
            </div>
            <svg viewBox="0 0 400 120" style="width: 100%">
              <rect
                x="20"
                y="30"
                width="40"
                height="90"
                fill="var(--color-a)"
                rx="4"
              />
              <rect
                x="65"
                y="50"
                width="40"
                height="70"
                fill="var(--color-b)"
                rx="4"
              />
              <rect
                x="120"
                y="10"
                width="40"
                height="110"
                fill="var(--color-a)"
                rx="4"
              />
              <rect
                x="165"
                y="40"
                width="40"
                height="80"
                fill="var(--color-b)"
                rx="4"
              />
              <rect
                x="220"
                y="25"
                width="40"
                height="95"
                fill="var(--color-a)"
                rx="4"
              />
              <rect
                x="265"
                y="55"
                width="40"
                height="65"
                fill="var(--color-b)"
                rx="4"
              />
              <rect
                x="320"
                y="15"
                width="40"
                height="105"
                fill="var(--color-a)"
                rx="4"
              />
              <rect
                x="365"
                y="35"
                width="40"
                height="85"
                fill="var(--color-b)"
                rx="4"
              />
            </svg>
            <GTChartLegend />
          </GTChartContainer>
        </section>

        <section class="mb-6">
          <h2 id="pg-carousel" style="scroll-margin-top: 1rem">Carousel</h2>
          <GTCarousel style="max-width: 500px">
            <GTCarouselSlide>
              <div
                style="
                  background: var(--color-primary);
                  height: 220px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: #fff;
                  font-size: var(--font-size-xl);
                "
              >
                Slide 1
              </div>
            </GTCarouselSlide>
            <GTCarouselSlide>
              <div
                style="
                  background: var(--color-success);
                  height: 220px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: #fff;
                  font-size: var(--font-size-xl);
                "
              >
                Slide 2
              </div>
            </GTCarouselSlide>
            <GTCarouselSlide>
              <div
                style="
                  background: var(--color-warning);
                  height: 220px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: #fff;
                  font-size: var(--font-size-xl);
                "
              >
                Slide 3
              </div>
            </GTCarouselSlide>
          </GTCarousel>
        </section>

        <section class="mb-6">
          <h2 id="pg-summary-list" style="scroll-margin-top: 1rem">
            Summary List
          </h2>
          <h3>Default with actions</h3>
          <GTSummaryList>
            <GTSummaryItem label="Navn" action="Redigér" action-label="navn">
              {{ people[0].fullName }}
            </GTSummaryItem>
            <GTSummaryItem label="Email" action="Redigér" action-label="email">
              {{ people[0].email }}
            </GTSummaryItem>
            <GTSummaryItem
              label="Adresse"
              action="Redigér"
              action-label="adresse"
            >
              Vestergade 1, 8000 Aarhus C
            </GTSummaryItem>
          </GTSummaryList>

          <h3>Card variant</h3>
          <GTSummaryList variant="card" title="Kontaktoplysninger">
            <GTSummaryItem label="Navn" action="Redigér" action-label="navn">
              {{ people[0].fullName }}
            </GTSummaryItem>
            <GTSummaryItem
              label="Telefon"
              action="Redigér"
              action-label="telefon"
            >
              +45 12 34 56 78
            </GTSummaryItem>
          </GTSummaryList>
        </section>

        <section class="mb-6">
          <h2 id="pg-table" style="scroll-margin-top: 1rem">Table</h2>
          <h3>Sortable + Selectable</h3>
          <GTTable
            v-model="tableSelected"
            :columns="tableColumns"
            :rows="tableRows"
            selectable
            caption="Medarbejdere"
          />
          <p class="text-sm text-secondary mt-1">
            Valgte: {{ tableSelected.length }} rækker
          </p>
          <h3>Zebra</h3>
          <GTTable
            :columns="tableColumns"
            :rows="tableRows"
            striped
            caption="Zebra table"
          />
        </section>

        <section class="mb-6">
          <h2 id="pg-tabs" style="scroll-margin-top: 1rem">Tabs</h2>
          <h3>Underline</h3>
          <GTTabs
            :tabs="[
              { id: 'a', label: 'Oversigt' },
              { id: 'b', label: 'Detaljer' },
              { id: 'c', label: 'Historik' },
            ]"
          >
            <GTTabPanel id="a"><p>Oversigt over status.</p></GTTabPanel>
            <GTTabPanel id="b"><p>Detaljeret konfiguration.</p></GTTabPanel>
            <GTTabPanel id="c"><p>Ændringshistorik.</p></GTTabPanel>
          </GTTabs>
          <h3>Segment</h3>
          <GTTabs
            variant="segment"
            :tabs="[
              { id: 'vue', label: 'Vue' },
              { id: 'nuxt', label: 'Nuxt' },
              { id: 'rn', label: 'React Native' },
            ]"
          >
            <GTTabPanel id="vue"><p>Vue 3 med Composition API.</p></GTTabPanel>
            <GTTabPanel id="nuxt"
              ><p>Nuxt-modul med auto-import.</p></GTTabPanel
            >
            <GTTabPanel id="rn"><p>Native komponenter.</p></GTTabPanel>
          </GTTabs>
          <h3>Pill</h3>
          <GTTabs
            variant="pill"
            :tabs="[
              { id: 'all', label: 'Alle' },
              { id: 'atoms', label: 'Atoms' },
              { id: 'mols', label: 'Molecules' },
            ]"
          >
            <GTTabPanel id="all"><p>Alle komponenter.</p></GTTabPanel>
            <GTTabPanel id="atoms"
              ><p>Badge, Button, Input, Toggle...</p></GTTabPanel
            >
            <GTTabPanel id="mols"
              ><p>Accordion, Alert, Card, Tabs...</p></GTTabPanel
            >
          </GTTabs>
        </section>

        <section class="mb-6">
          <h2 id="pg-address" style="scroll-margin-top: 1rem">Address Input</h2>
          <div class="flex flex-col gap-4">
            <GTAddressInput
              v-model="addressValue"
              label="Adresse"
              help-text="Begynd at skrive din adresse"
              required
            />
            <GTAddressInput
              v-model="roadValue"
              label="Vejnavn"
              type="vejnavn"
              placeholder="Søg vejnavn..."
            />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-toggle" style="scroll-margin-top: 1rem">Toggle</h2>
          <div class="flex flex-col gap-2">
            <GTToggle v-model="toggleValue" label="Notifications" />
            <p>{{ toggleValue ? 'On' : 'Off' }}</p>
          </div>
        </section>

        <section class="mb-6">
          <h3>Toggle sizes</h3>
          <div class="flex flex-col gap-2">
            <GTToggle v-model="toggleValue" size="sm" label="Small" />
            <GTToggle v-model="toggleValue" size="md" label="Medium" />
            <GTToggle v-model="toggleValue" size="lg" label="Large" />
          </div>
        </section>

        <section class="mb-6">
          <h3>Toggle states</h3>
          <div class="flex flex-col gap-2">
            <GTToggle :model-value="true" label="Always on" />
            <GTToggle :model-value="false" label="Always off" />
            <GTToggle v-model="toggleDisabled" disabled label="Disabled" />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-spinner" style="scroll-margin-top: 1rem">Spinner</h2>
          <h3>Small (inline)</h3>
          <div class="flex items-center gap-4" style="font-size: 1.5rem">
            <GTSpinner />
            <GTSpinner variant="light" />
          </div>
          <h3>Large</h3>
          <div class="flex flex-col gap-2">
            <GTSpinner size="lg" />
            <GTSpinner size="lg" text="Henter data…" />
          </div>
          <h3>Backdrop</h3>
          <div
            style="
              position: relative;
              min-height: 8rem;
              border: 1px solid var(--color-border-medium);
              border-radius: var(--radius-md);
              padding: 1rem;
            "
          >
            <p>Indhold bag spinneren.</p>
            <p>Mere indhold her.</p>
            <GTSpinner size="lg" backdrop text="Indlæser sektion…" />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-modal" style="scroll-margin-top: 1rem">Modal</h2>
          <div class="flex flex-wrap gap-2">
            <GTButton size="sm" variant="primary" @click="showModal = true">
              Standard modal
            </GTButton>
            <GTButton
              size="sm"
              variant="negative"
              @click="showPersistentModal = true"
            >
              Persistent modal
            </GTButton>
          </div>
          <GTModal v-model:open="showModal" title="Bekræft handling">
            <p>Er du sikker på at du vil fortsætte?</p>
            <template #footer>
              <GTButton variant="outlined" size="sm" @click="showModal = false"
                >Annuller</GTButton
              >
              <GTButton variant="primary" size="sm" @click="showModal = false"
                >Bekræft</GTButton
              >
            </template>
          </GTModal>
          <GTModal
            v-model:open="showPersistentModal"
            title="Slet konto?"
            persistent
          >
            <p>Denne handling kan ikke fortrydes.</p>
            <template #footer>
              <GTButton
                variant="outlined"
                size="sm"
                @click="showPersistentModal = false"
                >Annuller</GTButton
              >
              <GTButton
                variant="negative"
                size="sm"
                @click="showPersistentModal = false"
                >Slet</GTButton
              >
            </template>
          </GTModal>
        </section>

        <section class="mb-6">
          <h3>As link</h3>
          <div class="flex flex-wrap items-center gap-2">
            <GTButton as="a" href="#link">Link button</GTButton>
            <GTButton as="a" href="#link" variant="outlined">
              Outlined link
            </GTButton>
          </div>
        </section>

        <section class="mb-6">
          <h3>Textarea</h3>
          <div class="flex flex-col gap-2" style="max-width: 400px">
            <GTTextarea
              v-model="textareaValue"
              label="Kommentar"
              placeholder="Skriv din kommentar..."
              help-text="Beskriv din situation"
            />
            <GTTextarea
              v-model="textareaValue"
              label="Med tegnbegrænsning"
              :max-chars="100"
            />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-tag" style="scroll-margin-top: 1rem">Tag</h2>
          <h3>Display</h3>
          <div class="flex flex-wrap gap-2">
            <GTTag label="Design" />
            <GTTag label="Tilgængelighed" />
            <GTTag label="Frontend" />
          </div>
          <h3>Dismissible</h3>
          <div class="flex flex-wrap gap-2">
            <GTTag label="Vue 3" dismissible />
            <GTTag label="TypeScript" dismissible />
          </div>
          <h3>Selectable</h3>
          <div class="flex flex-wrap gap-2">
            <GTTag label="Design" :selected="true" />
            <GTTag label="Code" :selected="false" />
            <GTTag label="A11y" :selected="true" />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-search" style="scroll-margin-top: 1rem">Search Field</h2>
          <div class="flex flex-col gap-2" style="max-width: 400px">
            <GTSearchField v-model="searchQuery" />
            <GTSearchField
              v-model="searchQuery"
              size="lg"
              placeholder="Søg i dokumentation..."
            />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-overflow" style="scroll-margin-top: 1rem">
            Overflow Menu
          </h2>
          <div class="flex flex-wrap gap-4">
            <GTOverflowMenu
              :items="[
                { label: 'Redigér', value: 'edit' },
                { label: 'Dupliker', value: 'duplicate' },
                { label: 'Arkivér', value: 'archive' },
                { label: 'Slet', value: 'delete', danger: true },
              ]"
            />
            <GTOverflowMenu
              label="Sortér"
              align="left"
              :items="[
                { label: 'Nyeste først', active: true },
                { label: 'Ældste først' },
                { label: 'Navn (A-Å)' },
              ]"
            />
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-tooltip" style="scroll-margin-top: 1rem">Tooltip</h2>
          <div class="flex flex-col gap-3" style="max-width: 400px">
            <GTTooltip content="CPR bruges til at verificere din identitet.">
              <GTInput label="CPR-nummer" placeholder="000000-0000" />
            </GTTooltip>
            <div class="flex gap-2">
              <GTTooltip content="Slet" trigger="hover">
                <GTButton variant="outlined" size="sm">
                  <GTIcon name="close" size="sm" />
                </GTButton>
              </GTTooltip>
              <GTTooltip content="Søg" trigger="hover">
                <GTButton variant="outlined" size="sm">
                  <GTIcon name="search" size="sm" />
                </GTButton>
              </GTTooltip>
            </div>
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-toast" style="scroll-margin-top: 1rem">Toast</h2>
          <div class="flex flex-wrap gap-2">
            <GTButton
              size="sm"
              variant="primary"
              @click="
                toast.success('Din ansøgning er afsendt', {
                  icon: 'check-circle',
                })
              "
            >
              Success
            </GTButton>
            <GTButton
              size="sm"
              variant="secondary"
              @click="
                toast.warning('Dette er en advarsel', {
                  icon: 'alert-triangle',
                })
              "
            >
              Warning
            </GTButton>
            <GTButton
              size="sm"
              variant="negative"
              @click="
                toast.error('Der opstod en fejl', { icon: 'alert-circle' })
              "
            >
              Error
            </GTButton>
            <GTButton
              size="sm"
              @click="
                toast.info('Du har fået en besked', {
                  icon: 'info-circle',
                  description: 'Yderligere detaljer.',
                })
              "
            >
              Info
            </GTButton>
            <GTButton
              size="sm"
              variant="outlined"
              @click="toast('Ændringer gemt')"
            >
              Default
            </GTButton>
          </div>
        </section>

        <section class="mb-6">
          <h2 id="pg-choice" style="scroll-margin-top: 1rem">
            Radio &amp; Checkbox
          </h2>
          <h3>Radio Group</h3>
          <GTRadioGroup
            v-model="radioValue"
            label="Sagen handler om"
            :options="[
              { value: 'insurance', label: 'Ulykkesforsikring' },
              { value: 'liability', label: 'Erstatningsansvar' },
              { value: 'company', label: 'Forsikringsselskab' },
            ]"
            required
          />
          <p class="body-text-sm text-secondary mt-2">
            Valgt: {{ radioValue || '(ingen)' }}
          </p>

          <h3>Checkbox Group</h3>
          <GTCheckboxGroup
            v-model="checkboxValues"
            label="Nationalitet"
            help-text="Angiv alle der gælder"
            :options="[
              { value: 'dk', label: 'Dansk' },
              { value: 'se', label: 'Svensk' },
              { value: 'other', label: 'Anden nationalitet' },
            ]"
          />
          <p class="body-text-sm text-secondary mt-2">
            Valgt:
            {{ checkboxValues.length ? checkboxValues.join(', ') : '(ingen)' }}
          </p>

          <h3>Standalone Checkbox</h3>
          <GTCheckbox
            v-model="acceptTerms"
            label="Jeg accepterer vilkårene"
            help-text="Læs vilkårene før du accepterer"
          />
        </section>
      </main>
    </div>
  </div>

  <GTToastContainer position="bottom-right" />

  <footer class="footer text-xs text-tertiary text-center">
    <p>&copy; 2026 Grundtone. Bygget med semantiske design tokens.</p>
  </footer>
</template>
