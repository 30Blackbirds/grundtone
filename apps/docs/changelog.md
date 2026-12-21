<script setup>
import { onMounted, onUnmounted } from 'vue'
import { data as releases } from './changelog.data'

const bumpBadge = {
  major: 'badge--error',
  minor: 'badge--success',
  patch: 'badge--info',
}

const newest = releases.find(release => release.id !== 'unreleased')

const isOpen = release => release === newest || release.id === 'unreleased'

/** A link to a collapsed release opens it. */
function openLinkedRelease() {
  const heading = document.getElementById(location.hash.slice(1))
  const details = heading?.closest('details')
  if (details) details.open = true
}

onMounted(() => {
  openLinkedRelease()
  window.addEventListener('hashchange', openLinkedRelease)
})
onUnmounted(() => window.removeEventListener('hashchange', openLinkedRelease))
</script>

# Changelog

All notable changes to Grundtone, newest first. The main packages share one version line; a package
with its own version line has its own heading when a change touched only that package. The tags on a
change show the `@grundtone` packages it is in. This page is generated from
[changesets](https://github.com/changesets/changesets).

<details
  v-for="release in releases"
  :key="release.id"
  :open="isOpen(release)"
  class="details details--card changelog-release"
>
  <summary class="details__summary">
    <span class="details__arrow" aria-hidden="true"></span>
    <h2 :id="release.id">{{ release.title }}</h2>
    <time v-if="release.date" :datetime="release.date">{{ release.date }}</time>
  </summary>
  <div class="details__content">
    <div class="details__body">
      <p v-if="!release.changes.length">Dependency updates only.</p>
      <div v-for="(change, i) in release.changes" :key="i" class="changelog-change">
        <div class="cluster cluster--gap-sm">
          <span class="badge badge--sm" :class="bumpBadge[change.bump]">{{ change.bump }}</span>
          <span v-for="pkg in change.packages" :key="pkg.name" class="badge badge--sm badge--neutral">
            {{ pkg.name.replace('@grundtone/', '') }} {{ pkg.version }}
          </span>
          <a v-if="change.link" :href="change.link.href" target="_blank" rel="noreferrer">{{ change.link.text }}</a>
        </div>
        <div v-html="change.html" />
      </div>
    </div>
  </div>
</details>

<style>
.changelog-release {
  margin: 1rem 0;
}

.changelog-release > summary {
  margin: 0;
}

.changelog-release p {
  line-height: inherit;
}

/* The neutral badge has the colour of the card it is on here. */
.changelog-release .badge--neutral {
  background: var(--vp-c-bg);
}

.changelog-release h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 1.125rem;
  line-height: 1.5;
}

.changelog-release time {
  color: var(--vp-c-text-2);
  font-weight: 400;
}

.changelog-change + .changelog-change {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
}
</style>
