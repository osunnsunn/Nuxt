<script setup>
  const router = useRoute();
  console.log('user id:', router.params.id);
</script>

<template>
  <h1>User ID Page</h1>
  <p>ページID: {{ $route.params.id }}</p>
</template>