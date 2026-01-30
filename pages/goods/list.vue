<script setup lang="ts">

interface Goods {
  id: number
  name: string
  image: string
}

const route = useRoute()
const id = route.params.id

const { data: goods, error } = useFetch<Goods[]>(
    'http://localhost:8080/api/goods/list',
  {
    credentials: 'include',
    server: false
  }
)
</script>

<template>
  <AppHeader title="商品ー覧" />
  
    <div>
      <div v-if="error">
        エラー
      </div>

      <div v-else-if="goods">
        <ul class="list">
          <li v-for="g in goods" :key="g.id">
            <p>商品ID：{{ g.id }} 【 {{ g.name }} 】</p>
            <div v-if="g.image">
              <img :src="`http://localhost:8080/img/${g.image}`" />
            </div>
            <div v-else>
              データはありません
            </div>
          </li>
        </ul>
      </div>

      <div v-else>
        データがありません
      </div>
  </div>
</template>

<style scoped>
img{
  width: 100px;
  height:100px;
}
</style>