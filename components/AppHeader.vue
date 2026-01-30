<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <header class="header">
    <h1 class="header__title">{{ title }}</h1>
  </header>
</template>

<style scoped>
.header {
  border-bottom: 3px solid #000;
}

.header__title {
  margin: 0;
  padding: 8px 30px;
  background-color: #888888;
  color: #fff;
  font-size: 20px;
}
</style>