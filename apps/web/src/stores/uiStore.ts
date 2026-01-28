import { defineStore } from 'pinia'
import { ref } from 'vue'

// Pinia ahora solo maneja estado de UI, no datos del servidor
// Los datos del servidor los maneja TanStack Query

export const useUIStore = defineStore('ui', () => {
  const selectedTaskId = ref<string | null>(null)
  const isTaskModalOpen = ref(false)

  function openTaskModal(taskId: string) {
    selectedTaskId.value = taskId
    isTaskModalOpen.value = true
  }

  function closeTaskModal() {
    selectedTaskId.value = null
    isTaskModalOpen.value = false
  }

  return {
    selectedTaskId,
    isTaskModalOpen,
    openTaskModal,
    closeTaskModal
  }
})
