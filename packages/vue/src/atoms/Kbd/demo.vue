<script setup lang="ts">
  import GTKbd from './Kbd.vue';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Combinations (platform detected after mount)</h3>
      <p>Open the command palette with <GTKbd keys="mod+k" />.</p>
      <p>Save as: <GTKbd keys="mod+shift+s" /></p>
    </section>

    <section class="gt-demo__section">
      <h3>Forced platform</h3>
      <p>Apple: <GTKbd keys="mod+alt+k" platform="apple" /></p>
      <p>Other: <GTKbd keys="mod+alt+k" platform="other" /></p>
    </section>

    <section class="gt-demo__section">
      <h3>Single keys and sizes</h3>
      <p>
        <GTKbd :keys="['up', 'down']" size="sm" /> move,
        <GTKbd keys="enter" size="sm" /> choose,
        <GTKbd keys="esc" size="sm" /> close
      </p>
    </section>
  </div>
</template>
