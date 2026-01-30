<script setup lang="ts">
const router = useRouter()

function goAbount() {
    router.push('/users/list')
}
</script>

<template>
  <AppHeader title="Nuxt Home" />
  <div class="container">
    <NuxtLink to="/ledger/main" class="btn c2">帳票管理</NuxtLink>
    <NuxtLink to="/users/list" class="btn">ユーザ一覧</NuxtLink>
    <NuxtLink to="/goods/list" class="btn">商品画像</NuxtLink>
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

.c2{
  padding: 12px 60px;
}
</style>