<script setup lang="ts">
import { useRoute } from 'vue-router'

interface User {
  id: number
  firstName: string
  lastName: string
  age: string
  email: string
  phone: string
}

const route = useRoute()

const { data: user, error } = useFetch<User>(
  route.params.id
    ? `http://localhost:8080/api/users/${route.params.id}`
    : null,
  {
    credentials: 'include',
    server: false
  }
)
</script>

<template>
  <div>
    <AppHeader title="ユーザ詳細" />

    <div v-if="error">
      エラー
    </div>

    <div v-else-if="user">
      ID: {{ user.id }} <br>
      名前: {{ user.firstName }} {{ user.lastName }} <br>
      年齢: {{ user.age }} <br>
      メール: {{ user.email }} <br>
      連絡先: {{ user.phone }}
    </div>

    <div v-else>
      読み込み中...
    </div>
  </div>
</template>