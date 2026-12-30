<script setup lang="ts">
  import GTBarChart from './BarChart.vue';

  const days = (values: number[]) =>
    values.map((value, i) => ({
      label: `${i + 1} December`,
      tick: `${i + 1}/12`,
      value,
    }));

  const requests = days([
    1200, 1810, 2950, 1640, 980, 1100, 2410, 1530, 2120, 2980, 4210, 2860, 2310,
    1450, 1890, 3870, 1120, 1330,
  ]);

  const PUBLISHED = [
    0, 1, 0, 0, 2, 0, 0, 0, 3, 1, 0, 0, 0, 0, 1, 0, 0, 4, 2, 0, 0, 0, 1, 0, 0,
    1, 2, 1,
  ];
  const published = days(PUBLISHED).map(({ label, value }, i) => ({
    label,
    value,
    tick: { 0: '4 weeks ago', 27: 'today' }[i],
  }));
  const quiet = published.map(day => ({ ...day, value: 0 }));
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Requests per day</h3>
      <GTBarChart
        label="Requests per day"
        value-header="Requests"
        :items="requests"
        :marked="requests.length - 1"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Small, without values</h3>
      <div style="max-width: 20rem">
        <GTBarChart
          label="Published per day, last 4 weeks"
          value-header="Published"
          :items="published"
          :marked="27"
          :height="56"
          :axis="false"
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Nothing yet</h3>
      <div style="max-width: 20rem">
        <GTBarChart
          label="Published per day, last 4 weeks"
          empty-text="Nothing published yet"
          :items="quiet"
          :height="56"
          :axis="false"
        />
      </div>
    </section>
  </div>
</template>
