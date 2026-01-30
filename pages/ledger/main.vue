<script setup lang="ts">
</script>

<template>
  <AppHeader title="帳票HOME" />
  <div class="container">
    <NuxtLink to="list" class="btn">帳票一覧</NuxtLink>
    <NuxtLink to="create" class="btn">帳票作成</NuxtLink>
  </div>
</template>

<style scoped>
.container{
  margin: 10px 20px;
}
.btn {
  display: inline-block;
  text-decoration: none;
  margin: 10px;
  padding: 12px 16px;
  color: #f9f9f9;
  background-color: #626262;
  border-radius: 4px;
}

.btn:hover {
	background-color: #595959;
}

.btn:active {
	background-color: #515151;
}
</style>