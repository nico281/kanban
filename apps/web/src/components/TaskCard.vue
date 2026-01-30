<script setup lang="ts">
import { useBoard } from '@/composables/useBoard'
import type { Task } from '@/types'

const props = defineProps<{
  task: Task
}>()

const { deleteTask } = useBoard()

function handleDelete() {
  deleteTask(props.task.id)
}
</script>

<template>
  <div
    class="bg-white rounded p-3 shadow-sm cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow group"
    :data-id="task.id"
  >
    <div class="flex justify-between items-start">
      <span class="text-sm text-gray-800">{{ task.title }}</span>
      <button
        @click="handleDelete"
        class="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        ×
      </button>
    </div>
  </div>
</template>
