<script setup lang="ts">
import { ref } from 'vue'

const startDate = ref('')
const endDate = ref('')

const exportExcel = () => {
  if (!startDate.value || !endDate.value) {
    alert('日付を入力してください')
    return
  }

  const start = `${startDate.value}T00:00:00`
  const end = `${endDate.value}T23:59:59`

  // ExcelファイルのURLに遷移させて自動ダウンロード
  const url = `http://localhost:8080/api/ledger/create?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`

  // 新しいタブを開くことで自動的にダウンロード
  window.open(url)
}
</script>

<template>
  <AppHeader title="帳票作成"/>
  <div class="container mx-auto p-4">
    <div class="mb-4">
      <label class="block mb-1 font-semibold">開始日：</label>
      <input type="date" v-model="startDate"/>
    </div>
    <div class="mb-4">
      <label class="block mb-1 font-semibold">終了日：</label>
      <input type="date" v-model="endDate"/>
    </div>
    <button @click="exportExcel">Excel 出力</button>
  </div>
</template>

<style scoped>
.container {
  margin: 20px 40px;
}
.mb-4 {
  margin: 20px 0;
}
button {
  padding: 12px 16px;
  color: #f9f9f9;
  background-color: #626262;
}
button:hover {
	background-color: #595959;
}
button:active {
	background-color: #515151;
}
</style>