<!-- FILE: src/views/DashboardView.vue -->
<template>
  <div class="app-layout">

    <!-- Mobile sidebar overlay -->
    <div class="sidebar-overlay" :class="{ open: sidebarOpen }" @click="sidebarOpen = false" aria-hidden="true"></div>

    <!-- Sidebar -->
    <AppSidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <header class="app-topbar" role="banner">
      <button class="topbar-hamburger" @click="sidebarOpen = true"
        aria-label="Open sidebar" :aria-expanded="sidebarOpen" aria-controls="appSidebar" type="button">
        <span aria-hidden="true">☰</span>
        <span class="sr-only">Menu</span>
      </button>
      <!-- FIX: label is visually hidden but linked to input — no orphaned label -->
      <div class="topbar-search" role="search">
        <label for="topbarSearch" class="sr-only">Search tasks</label>
        <span class="topbar-search-icon" aria-hidden="true">🔍</span>
        <input type="search" id="topbarSearch" placeholder="Search tasks…"
          v-model="searchQuery"
          @input="filterStore.setSearch(searchQuery)"
          autocomplete="off">
      </div>
      <div class="topbar-actions">
        <button class="btn btn-outline btn-sm" @click="taskFormOpen = true"
          type="button" aria-label="Add new task">+ New Task</button>
      </div>
    </header>

    <!-- Main -->
    <main class="app-main">
      <div class="app-content" id="main-content" tabindex="-1">

        <div class="page-header">
          <h1>{{ pageTitle }}</h1>
          <p>{{ pageSubtitle }}</p>
        </div>

        <!-- Stats -->
        <div class="stats-row" role="list" aria-label="Task statistics">
          <div class="stat-card" role="listitem">
            <div class="stat-label">Total</div>
            <div class="stat-value">{{ taskStore.totalTasks }}</div>
            <div class="stat-sub">tasks</div>
          </div>
          <div class="stat-card" role="listitem">
            <div class="stat-label">Completed</div>
            <div class="stat-value">{{ taskStore.completedTasks }}</div>
            <div class="stat-sub">done ✓</div>
          </div>
          <div class="stat-card" role="listitem">
            <div class="stat-label">Pending</div>
            <div class="stat-value">{{ taskStore.pendingTasks }}</div>
            <div class="stat-sub">to do</div>
          </div>
          <div class="stat-card" role="listitem">
            <div class="stat-label">Overdue</div>
            <div class="stat-value overdue">{{ taskStore.overdueTasks }}</div>
            <div class="stat-sub">needs attention</div>
          </div>
        </div>

        <!-- Filter pills -->
        <div class="filter-bar" role="group" aria-label="Filter tasks by priority">
          <button v-for="pill in priorityPills" :key="pill.value"
            class="filter-pill" :class="{ active: activePriority === pill.value }"
            :aria-pressed="activePriority === pill.value"
            @click="setPriority(pill.value)">
            {{ pill.label }}
          </button>
        </div>

        <!-- Task list -->
        <TaskList
          :tasks="filteredTasks"
          @toggle="taskStore.toggleTask"
          @edit="openEdit"
          @delete="openDelete"
        />

      </div>
    </main>

    <!-- FAB — FIX: visible text + aria-label, not just a "+" symbol -->
    <button class="fab" @click="taskFormOpen = true" type="button"
      aria-label="Create new task">
      <span aria-hidden="true">+</span>
      <span class="fab-label">New Task</span>
    </button>

    <!-- Task Form Modal -->
    <TaskForm
      :open="taskFormOpen"
      :editing-task="editingTask"
      @close="closeTaskForm"
      @saved="closeTaskForm"
    />

    <!-- Delete Confirm Modal -->
    <div class="modal-overlay" :class="{ open: deleteConfirmOpen }"
      role="dialog" aria-modal="true" aria-labelledby="deleteTitle">
      <div class="modal" style="max-width:400px">
        <div class="modal-header">
          <h2 id="deleteTitle">Delete Task</h2>
          <button class="modal-close" @click="deleteConfirmOpen = false" aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          <p>Are you sure you want to delete <strong>{{ deleteTarget?.title }}</strong>? This cannot be undone.</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-ghost" @click="deleteConfirmOpen = false">Cancel</button>
          <button class="btn btn-danger" @click="confirmDelete">Delete Task</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTaskStore } from '../stores/tasks'
import { useToast } from '../composables/useToast'
import AppSidebar from '../components/layout/Sidebar.vue'
import TaskList   from '../components/tasks/TaskList.vue'
import TaskForm   from '../components/tasks/TaskForm.vue'

const taskStore = useTaskStore()
const { showToast } = useToast()

// UI state
const sidebarOpen      = ref(false)
const taskFormOpen     = ref(false)
const editingTask      = ref(null)
const deleteConfirmOpen = ref(false)
const deleteTarget     = ref(null)
const searchQuery      = ref('')
const activePriority   = ref('all')
const activeView       = ref('all')

// Page title
const pageTitle = computed(() => {
  const titles = { all: 'All Tasks', today: "Today's Tasks", upcoming: 'Upcoming', shared: 'Shared with Me' }
  return titles[activeView.value] || 'All Tasks'
})
const pageSubtitle = computed(() => 'Manage and organise everything in one place')

// Priority pills
const priorityPills = [
  { value: 'all', label: 'All' },
  { value: 'high', label: '🔴 High' },
  { value: 'medium', label: '🟡 Medium' },
  { value: 'low', label: '🟢 Low' },
  { value: 'completed', label: '✓ Done' },
]

// Filtering
const filteredTasks = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  let list = [...taskStore.tasks]

  if (activeView.value === 'today')    list = list.filter(t => t.due === today)
  if (activeView.value === 'upcoming') list = list.filter(t => t.due > today)
  if (activeView.value === 'shared')   list = list.filter(t => t.sharedWith?.length > 0)

  if (activePriority.value === 'completed') list = list.filter(t => t.completed)
  else if (activePriority.value !== 'all')  list = list.filter(t => t.priority === activePriority.value && !t.completed)

  if (searchQuery.value) list = list.filter(t => t.title.toLowerCase().includes(searchQuery.value.toLowerCase()))

  return list
})

function setPriority(val) { activePriority.value = val }

// Edit
function openEdit(task) {
  editingTask.value = task
  taskFormOpen.value = true
}
function closeTaskForm() {
  taskFormOpen.value = false
  editingTask.value = null
}

// Delete
function openDelete(task) {
  deleteTarget.value = task
  deleteConfirmOpen.value = true
}
function confirmDelete() {
  taskStore.deleteTask(deleteTarget.value.id)
  deleteConfirmOpen.value = false
  showToast('Task deleted.', 'info')
}
</script>

<style scoped>
.app-layout { display: flex; min-height: 100vh; }

.sidebar-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 199; }
.sidebar-overlay.open { display: block; }

.app-topbar {
  position: fixed; top: 0; left: var(--sidebar-w); right: 0; height: 64px; z-index: 100;
  background: var(--bg); border-bottom: 1px solid var(--border);
  display: flex; align-items: center; padding: 0 28px; gap: 16px;
}
.topbar-hamburger { display: none; background: none; border: none; padding: 6px; color: var(--text); font-size: 20px; cursor: pointer; }
.topbar-search { flex: 1; max-width: 360px; position: relative; }
.topbar-search input { width: 100%; padding: 8px 14px 8px 36px; background: var(--bg-panel); border: 1.5px solid var(--border); border-radius: var(--radius-sm); color: var(--text); font-size: var(--fs-sm); }
.topbar-search input::placeholder { color: var(--text-muted); }
.topbar-search input:focus { outline: none; border-color: var(--accent); background: var(--bg-card); }
.topbar-search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--text-muted); pointer-events: none; }
.topbar-actions { margin-left: auto; }

.app-main { margin-left: var(--sidebar-w); padding-top: 64px; min-height: 100vh; flex: 1; }
.app-content { padding: 32px 28px; max-width: 1100px; }

.page-header { margin-bottom: 28px; }
.page-header h1 { font-family: var(--font-display); font-size: 1.75rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 4px; }
.page-header p { color: var(--text-muted); font-size: var(--fs-sm); }

.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }
.stat-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px 22px; transition: box-shadow var(--transition); }
.stat-card:hover { box-shadow: var(--shadow-hover); }
.stat-label { font-size: var(--fs-xs); color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; font-weight: 500; }
.stat-value { font-family: var(--font-display); font-size: 2rem; font-weight: 700; margin: 4px 0 2px; letter-spacing: -0.02em; }
.stat-value.overdue { color: var(--danger); }
.stat-sub { font-size: var(--fs-xs); color: var(--text-muted); }

.filter-bar { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
.filter-pill { padding: 6px 16px; border-radius: 999px; font-size: var(--fs-xs); font-weight: 500; border: 1.5px solid var(--border); background: none; color: var(--text-muted); cursor: pointer; transition: all var(--transition); }
.filter-pill:hover { border-color: var(--accent); color: var(--text); }
.filter-pill.active { background: var(--accent); color: var(--text-inverse); border-color: var(--accent); }

.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}

.fab {
  position: fixed; bottom: 28px; right: 28px;
  border-radius: 28px; /* pill shape to fit text */
  background: var(--text); color: var(--text-inverse);
  border: none; font-size: var(--fs-sm); font-weight: 600;
  display: flex; align-items: center; gap: 6px;
  padding: 12px 20px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
  cursor: pointer; z-index: 150;
  transition: transform var(--transition), box-shadow var(--transition);
}
.fab:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(0,0,0,0.25); }
.fab-label { font-size: var(--fs-sm); }

@media (max-width: 900px) {
  .app-main { margin-left: 0; }
  .app-topbar { left: 0; }
  .topbar-hamburger { display: flex; }
  .stats-row { grid-template-columns: repeat(2, 1fr); }
  .fab { bottom: 20px; right: 20px; }
}
@media (max-width: 600px) {
  .stats-row { grid-template-columns: 1fr 1fr; }
}
</style>
