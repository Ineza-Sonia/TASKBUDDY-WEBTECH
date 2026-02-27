<!-- FILE: src/components/tasks/TaskList.vue -->
<template>
  <div class="tasks-container" role="list" aria-label="Tasks" aria-live="polite">

    <!-- Empty state -->
    <div v-if="tasks.length === 0" class="empty-state">
      <div class="empty-icon" aria-hidden="true">📭</div>
      <h2 class="empty-title">No tasks here</h2>
      <p>Click the <strong>+ New Task</strong> button above or the button below to get started.</p>
    </div>

    <!-- Task cards -->
    <article
      v-for="task in tasks" :key="task.id"
      class="task-card" :class="{ completed: task.completed }"
      role="listitem"
    >
      <!-- FIX: checkbox button has descriptive aria-label — not empty -->
      <button
        class="task-checkbox" :class="{ checked: task.completed }"
        @click="$emit('toggle', task.id)"
        :aria-label="`${task.completed ? 'Mark as not done' : 'Mark as done'}: ${task.title}`"
        :aria-pressed="task.completed"
        type="button"
      >
        <!-- FIX: visible checkmark text inside for non-CSS renderers -->
        <span class="checkbox-inner" aria-hidden="true">{{ task.completed ? '✓' : '' }}</span>
      </button>

      <!-- Info (click to edit) -->
      <div class="task-info" @click="$emit('edit', task)" role="button" tabindex="0"
        @keydown.enter="$emit('edit', task)" @keydown.space.prevent="$emit('edit', task)"
        :aria-label="`Edit task: ${task.title}`">
        <div class="task-title">{{ task.title }}</div>
        <div class="task-meta">
          <!-- FIX: badge has sufficient contrast, see CSS -->
          <span class="task-badge" :class="task.category">{{ catLabel(task.category) }}</span>
          <!-- FIX: priority not colour-only — includes text label -->
          <span class="priority-tag" :class="task.priority">
            {{ task.priority.charAt(0).toUpperCase() + task.priority.slice(1) }}
          </span>
          <span v-if="task.due" class="task-due" :class="{ overdue: isOverdue(task) }">
            📅 {{ formatDue(task.due) }}{{ isOverdue(task) ? ' — overdue' : '' }}
          </span>
          <span v-if="task.sharedWith?.length" class="task-share-badge">
            👥 Shared ({{ task.sharedWith.length }})
          </span>
        </div>
      </div>

      <!-- Action buttons — FIX: all have aria-labels, not empty -->
      <div class="task-actions" role="group" :aria-label="`Actions for: ${task.title}`">
        <button type="button" class="action-btn" @click="$emit('edit', task)"
          :aria-label="`Edit task: ${task.title}`" title="Edit task">
          <span aria-hidden="true">✏️</span>
          <span class="sr-only">Edit</span>
        </button>
        <button type="button" class="action-btn" @click="$emit('delete', task)"
          :aria-label="`Delete task: ${task.title}`" title="Delete task">
          <span aria-hidden="true">🗑️</span>
          <span class="sr-only">Delete</span>
        </button>
      </div>

    </article>
  </div>
</template>

<script setup>
defineProps({ tasks: { type: Array, required: true } })
defineEmits(['toggle', 'edit', 'delete'])

const today = new Date().toISOString().split('T')[0]

function isOverdue(task) {
  return task.due && task.due < today && !task.completed
}
function formatDue(due) {
  if (due === today) return 'Today'
  return new Date(due + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}
function catLabel(cat) {
  return { work: '💼 Work', personal: '👤 Personal', study: '📚 Study', health: '🏃 Health' }[cat] || cat
}
</script>

<style scoped>
/* Screen-reader only utility */
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}

.tasks-container { display: flex; flex-direction: column; gap: 10px; }

.empty-state { text-align: center; padding: 64px 24px; }
.empty-icon { font-size: 3rem; margin-bottom: 16px; }
/* FIX: h2 follows dashboard's h1 correctly */
.empty-title { font-size: var(--fs-md); font-weight: 700; color: var(--text); margin-bottom: 8px; }
.empty-state p { font-size: var(--fs-sm); color: var(--text-muted); }

.task-card {
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 16px 18px;
  display: flex; align-items: center; gap: 14px;
  transition: box-shadow var(--transition), transform var(--transition);
}
.task-card:hover { box-shadow: var(--shadow); transform: translateY(-1px); }
.task-card.completed { opacity: 0.65; }

/* FIX: checkbox is a visible, styled button — not empty */
.task-checkbox {
  width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0;
  border: 2px solid var(--text-muted);
  background: none; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all var(--transition); padding: 0;
}
.task-checkbox:hover { border-color: var(--accent); }
.task-checkbox.checked {
  background: var(--accent); border-color: var(--accent);
}
/* FIX: checkmark text is visible and contrasts with the dark fill */
.checkbox-inner {
  font-size: 11px; font-weight: 900;
  color: var(--text-inverse);
  line-height: 1;
}

.task-info {
  flex: 1; min-width: 0; cursor: pointer;
  border-radius: var(--radius-sm);
  padding: 2px;
}
.task-info:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }

.task-title { font-weight: 500; font-size: var(--fs-sm); margin-bottom: 5px; line-height: 1.4; }
.task-card.completed .task-title { text-decoration: line-through; color: var(--text-muted); }

.task-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

/* FIX: badge colours pass WCAG AA contrast */
.task-badge {
  font-size: var(--fs-xs); padding: 2px 9px; border-radius: 999px;
  font-weight: 600; border: 1.5px solid;
}
.task-badge.work     { background: #F2F2F0; color: #111111; border-color: #AAAAAA; }
.task-badge.personal { background: #ECFDF5; color: #115235; border-color: #6EE7B7; }
.task-badge.study    { background: #FFFBEB; color: #6B4700; border-color: #FCD34D; }
.task-badge.health   { background: #FEF2F2; color: #7A1010; border-color: #FCA5A5; }
[data-theme="dark"] .task-badge.work     { background: #222; color: #F0F0EC; border-color: #555; }
[data-theme="dark"] .task-badge.personal { background: #052E16; color: #6EE7B7; border-color: #166534; }
[data-theme="dark"] .task-badge.study    { background: #1C1507; color: #FCD34D; border-color: #92400E; }
[data-theme="dark"] .task-badge.health   { background: #1F0505; color: #FCA5A5; border-color: #7F1D1D; }
[data-theme="high-contrast"] .task-badge { background: transparent !important; color: var(--text) !important; border-color: var(--text) !important; }

/* FIX: priority shown as text tag, not colour-only dot */
.priority-tag {
  font-size: var(--fs-xs); font-weight: 700;
  padding: 1px 8px; border-radius: 4px; border: 1.5px solid;
}
.priority-tag.high   { color: #7A1010; border-color: #FCA5A5; background: #FEF2F2; }
.priority-tag.medium { color: #6B4700; border-color: #FCD34D; background: #FFFBEB; }
.priority-tag.low    { color: #115235; border-color: #6EE7B7; background: #ECFDF5; }
[data-theme="dark"] .priority-tag.high   { color: #FCA5A5; border-color: #7F1D1D; background: #1F0505; }
[data-theme="dark"] .priority-tag.medium { color: #FCD34D; border-color: #92400E; background: #1C1507; }
[data-theme="dark"] .priority-tag.low    { color: #6EE7B7; border-color: #166534; background: #052E16; }

.task-due { font-size: var(--fs-xs); color: var(--text-muted); }
.task-due.overdue { color: #9B1C1C; font-weight: 600; }
[data-theme="dark"] .task-due.overdue { color: #F87171; }
.task-share-badge { font-size: var(--fs-xs); color: var(--text-muted); }

.task-actions { display: flex; gap: 4px; opacity: 0; transition: opacity var(--transition); }
.task-card:hover .task-actions,
.task-card:focus-within .task-actions { opacity: 1; }

/* FIX: action buttons are not empty — have aria-label + sr-only text */
.action-btn {
  background: none; border: 1.5px solid transparent; border-radius: var(--radius-sm);
  padding: 6px 8px; cursor: pointer; color: var(--text-muted);
  display: flex; align-items: center; gap: 4px;
  font-size: var(--fs-sm);
  transition: all var(--transition);
}
.action-btn:hover { border-color: var(--border); background: var(--bg-panel); color: var(--text); }
</style>
