<script setup lang="ts">
import { ref } from 'vue'
import { useBoard } from '@/composables/useBoard'
import type { Column } from '@/types'
import TaskCard from '@/components/TaskCard.vue'

const props = defineProps<{
  column: Column
}>()

const { createTask, moveTask } = useBoard()
const newTaskTitle = ref('')

function handleAddTask() {
  if (newTaskTitle.value.trim()) {
    createTask(props.column.id, newTaskTitle.value.trim())
    newTaskTitle.value = ''
  }
}

function handleDrop(e: DragEvent) {
  const taskId = e.dataTransfer?.getData('taskId')
  if (taskId) {
    moveTask(taskId, props.column.id)
  }
}
</script>

<template>
  <div
    class="bg-gray-200 rounded-lg p-3 min-w-[280px] max-w-[280px]"
    @dragover.prevent
    @drop="handleDrop"
  >
    <h2 class="font-semibold text-gray-700 mb-3">{{ column.name }}</h2>

    <div class="space-y-2 min-h-[100px]">
      <TaskCard
        v-for="task in column.tasks"
        :key="task.id"
        :task="task"
      />
    </div>

    <form @submit.prevent="handleAddTask" class="mt-3">
      <input
        v-model="newTaskTitle"
        type="text"
        placeholder="+ Agregar tarea"
        class="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:outline-none focus:border-blue-500"
      />
    </form>
  </div>
</template>
