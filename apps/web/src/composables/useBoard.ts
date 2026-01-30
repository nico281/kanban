import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { api } from '@/api'
import type { CreateTaskDto, MoveTaskDto } from '@/api'

export function useBoard() {
  const queryClient = useQueryClient()

  // Query: obtener columnas con tareas
  const {
    data: columns,
    isLoading,
    error
  } = useQuery({
    queryKey: ['columns'],
    queryFn: api.getColumns
  })

  // Mutation: crear tarea
  const createTaskMutation = useMutation({
    mutationFn: (data: CreateTaskDto) => api.createTask(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['columns'] })
    }
  })

  // Mutation: mover tarea
  const moveTaskMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: MoveTaskDto }) =>
      api.moveTask(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['columns'] })
    }
  })

  // Mutation: eliminar tarea
  const deleteTaskMutation = useMutation({
    mutationFn: (id: string) => api.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['columns'] })
    }
  })

  // Helpers
  function createTask(columnId: string, title: string) {
    return createTaskMutation.mutate({ columnId, title })
  }

  function moveTask(taskId: string, toColumnId: string, position?: number) {
    return moveTaskMutation.mutate({
      id: taskId,
      data: { columnId: toColumnId, position }
    })
  }

  function deleteTask(taskId: string) {
    return deleteTaskMutation.mutate(taskId)
  }

  return {
    // Data
    columns,
    isLoading,
    error,

    // Actions
    createTask,
    moveTask,
    deleteTask,

    // Mutation states (si los necesitás)
    isCreating: createTaskMutation.isPending,
    isMoving: moveTaskMutation.isPending,
    isDeleting: deleteTaskMutation.isPending
  }
}
