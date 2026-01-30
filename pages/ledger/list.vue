<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AppHeader from '@/components/AppHeader.vue' // AppHeader のパスを確認してください

interface ExcelFile {
  name: string
  url: string
}

const excelFiles = ref<ExcelFile[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:8080/api/ledger/list')
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)

    const data: string[] = await res.json()
    excelFiles.value = data.map(name => ({
      name,
      url: `http://localhost:8080/${name}`
    }))
  } catch (err: any) {
    console.error(err)
    error.value = err.message || 'データ取得に失敗しました'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AppHeader title="帳票一覧" />

  <div>
    <div v-if="loading">読み込み中...</div>
    <div v-else-if="error">{{ error }}</div>
    <ul v-else>
      <li v-for="file in excelFiles" :key="file.name">
        <a :href="file.url" target="_blank" >
          {{ file.name }}
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.container{
  margin: 10px 20px;
}
li{
  margin: 20px;
}
a{
  color: #f9f9f9;
}
a:hover {
	background-color: #595959;
}

a:active {
	background-color: #515151;
}
</style>