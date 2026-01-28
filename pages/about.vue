<script setup>
const { count, inc, dec } = useCounter(1);
const { $hello } = useNuxtApp();
</script>

<template>
  <h1>About Page</h1>
  <div>Count:{{ count }}</div>
  <div>
    <Button @click="() => inc()">increase</button>
    <Button @click="() => dec()">decrease</button>
  </div>
  <h2>{{ $hello('World') }}</h2>
</template>