<script setup lang="ts">
  import { ref } from 'vue';
  import GTCountdown from './Countdown.vue';
  import GTButton from '../Button/Button.vue';

  const seconds = ref(45);
  const paused = ref(false);
  const done = ref(false);

  function restart() {
    done.value = false;
    // A new value restarts the clock.
    seconds.value = seconds.value === 45 ? 44 : 45;
  }
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>With wording</h3>
      <p>
        <GTCountdown :seconds="seconds" :paused="paused" @done="done = true">
          <template #default="{ time }">Try again in {{ time }}</template>
          <template #done>You can try again now</template>
        </GTCountdown>
      </p>
      <div class="gt-demo__row">
        <GTButton size="sm" variant="outlined" @click="paused = !paused">
          {{ paused ? 'Resume' : 'Pause' }}
        </GTButton>
        <GTButton size="sm" variant="outlined" @click="restart">
          Restart
        </GTButton>
        <GTButton size="sm" :disabled="!done">Try again</GTButton>
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Plain, over an hour</h3>
      <GTCountdown :seconds="3725" />
    </section>
  </div>
</template>
