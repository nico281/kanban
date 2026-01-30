<script setup lang="ts">
import { ref, watch } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import { useBoard } from '@/composables/useBoard'
import type { Column, Task } from '@/types'
import TaskCard from '@/components/TaskCard.vue'

const props = defineProps<{
  column: Column
}>()

const { createTask, moveTask } = useBoard()
const newTaskTitle = ref('')
const tasks = ref<Task[]>(props.column.tasks ?? [])

watch(() => props.column.tasks, (newTasks) => {
  tasks.value = newTasks ?? []
})

function handleAddTask() {
  if (newTaskTitle.value.trim()) {
    createTask(props.column.id, newTaskTitle.value.trim())
    newTaskTitle.value = ''
  }
}

function onDragEnd(evt: any) {
  const taskId = evt.item.dataset.id
  const toColumnId = evt.to.dataset.columnId
  const newIndex = evt.newIndex
  if (taskId && toColumnId != null) {
    moveTask(taskId, toColumnId, newIndex)
  }
}
</script>

<template>
  <div class="bg-gray-200 rounded-lg p-3 min-w-[280px] max-w-[280px]">
    <h2 class="font-semibold text-gray-700 mb-3">{{ column.name }}</h2>

    <VueDraggable
      v-model="tasks"
      group="tasks"
      :animation="150"
      item-key="id"
      class="space-y-2 min-h-[100px]"
      :data-column-id="column.id"
      @end="onDragEnd"
    >
      <template #item="{ element }">
        <TaskCard :task="element" :data-id="element.id" />
      </template>
    </VueDraggable>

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
