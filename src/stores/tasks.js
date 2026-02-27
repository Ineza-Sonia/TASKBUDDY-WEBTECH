// FILE: src/stores/tasks.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTaskStore = defineStore('tasks', () => {
  // State
  const tasks = ref([])

  // Getters
  const totalTasks     = computed(() => tasks.value.length)
  const completedTasks = computed(() => tasks.value.filter(t => t.completed).length)
  const pendingTasks   = computed(() => tasks.value.filter(t => !t.completed).length)
  const overdueTasks   = computed(() => {
    const today = new Date().toISOString().split('T')[0]
    return tasks.value.filter(t => t.due && t.due < today && !t.completed).length
  })

  function countByCategory(cat) {
    return tasks.value.filter(t => t.category === cat).length
  }

  // Actions
  function seedSampleTasks() {
    if (tasks.value.length > 0) return
    const today    = new Date().toISOString().split('T')[0]
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    tasks.value = [
      { id: 1, title: 'Prepare presentation for Monday meeting', desc: 'Include Q3 results', category: 'work', priority: 'high', due: tomorrow, completed: false, sharedWith: [] },
      { id: 2, title: 'Submit INSY 8413 assignment', desc: '', category: 'study', priority: 'high', due: today, completed: false, sharedWith: [{ email: 'alice@example.com', name: 'Alice M.', perm: 'view' }] },
      { id: 3, title: 'Buy groceries for the week', desc: 'Milk, eggs, bread', category: 'personal', priority: 'medium', due: today, completed: false, sharedWith: [] },
      { id: 4, title: 'Morning run (5km)', desc: '', category: 'health', priority: 'low', due: today, completed: true, sharedWith: [] },
      { id: 5, title: 'Review pull requests from teammates', desc: '', category: 'work', priority: 'medium', due: tomorrow, completed: false, sharedWith: [{ email: 'bob@example.com', name: 'Bob K.', perm: 'edit' }] },
      { id: 6, title: 'Call dentist for appointment', desc: '', category: 'health', priority: 'medium', due: yesterday, completed: false, sharedWith: [] },
    ]
  }

  function addTask(taskData) {
    tasks.value.unshift({
      ...taskData,
      id: Date.now(),
      completed: false,
      sharedWith: taskData.sharedWith || []
    })
  }

  function updateTask(id, updates) {
    const task = tasks.value.find(t => t.id === id)
    if (task) Object.assign(task, updates)
  }

  function deleteTask(id) {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  function toggleTask(id) {
    const task = tasks.value.find(t => t.id === id)
    if (task) task.completed = !task.completed
  }

  function clearCompleted() {
    tasks.value = tasks.value.filter(t => !t.completed)
  }

  return {
    tasks, totalTasks, completedTasks, pendingTasks, overdueTasks,
    countByCategory, seedSampleTasks,
    addTask, updateTask, deleteTask, toggleTask, clearCompleted
  }
})
