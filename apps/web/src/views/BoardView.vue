<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useBoard } from '@/composables/useBoard'
import { useAuth } from '@/composables/useAuth'
import Column from '@/components/Column.vue'

const router = useRouter()
const { columns, isLoading, error } = useBoard()
const { user, logout } = useAuth()

async function handleLogout() {
  await logout()
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-xl font-bold text-gray-800">Mi Kanban</h1>
        <div class="flex items-center gap-4">
          <span class="text-sm text-gray-600">{{ user?.name }}</span>
          <button
            @click="handleLogout"
            class="text-sm text-gray-500 hover:text-gray-700"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>

    <main class="p-6">
      <div v-if="isLoading" class="text-gray-500">
        Cargando...
      </div>

      <div v-else-if="error" class="text-red-500">
        Error: {{ error.message }}
      </div>

      <div v-else class="flex gap-4 overflow-x-auto pb-4">
        <Column
          v-for="column in columns"
          :key="column.id"
          :column="column"
        />
      </div>
    </main>
  </div>
</template>
