<script setup lang="ts">

interface User {
  id: number
  firstName: string
  lastName: string
  email: string
}

const { data: users, error } = useFetch<User[]>(
    'http://localhost:8080/api/users/list',
  {
    credentials: 'include',
    server: false
  }
)
</script>

<template>
  <AppHeader title="ユーザー覧" />
  
    <div>
      <div v-if="error">
        エラー
      </div>

      <div v-else-if="users">
      取得成功
        <ul>
          <li v-for="user in users" :key="user.id">
            {{ user.id }} :
            {{ user.firstName }} {{ user.lastName }}（{{ user.email }}）
          </li>
        </ul>
      </div>

      <div v-else>
        読み込み中...
      </div>
  </div>
</template>