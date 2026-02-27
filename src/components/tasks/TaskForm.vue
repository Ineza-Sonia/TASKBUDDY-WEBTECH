<!-- FILE: src/components/tasks/TaskForm.vue -->
<template>
  <div class="modal-overlay" :class="{ open }"
    role="dialog" aria-modal="true" aria-labelledby="taskModalTitle"
    @keydown.esc="$emit('close')">
    <div class="modal">

      <div class="modal-header">
        <h2 id="taskModalTitle">{{ editingTask ? 'Edit Task' : 'New Task' }}</h2>
        <button class="modal-close" @click="$emit('close')" aria-label="Close task form">✕</button>
      </div>

      <div class="modal-body">
        <!-- Title -->
        <div class="form-group">
          <label class="form-label" for="taskTitle">Task title <span aria-label="required">*</span></label>
          <input class="form-input" :class="{ error: errors.title }" type="text" id="taskTitle"
            ref="titleRef"
            v-model="form.title"
            placeholder="e.g. Prepare presentation for Monday's meeting"
            aria-required="true" />
          <div class="field-error" :class="{ visible: errors.title }" role="alert">{{ errors.title }}</div>
        </div>

        <!-- Description -->
        <div class="form-group">
          <label class="form-label" for="taskDesc">
            Description <span style="color:var(--text-muted);font-weight:400">(optional)</span>
          </label>
          <textarea class="form-textarea" id="taskDesc" v-model="form.desc" rows="2"
            placeholder="Add any extra details about this task…"></textarea>
        </div>

        <!-- Category & Due -->
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="taskCategory">Category</label>
            <select class="form-select" id="taskCategory" v-model="form.category" aria-label="Task category">
              <option value="work">💼 Work</option>
              <option value="personal">👤 Personal</option>
              <option value="study">📚 Study</option>
              <option value="health">🏃 Health</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="taskDue">Due date</label>
            <input class="form-input" type="date" id="taskDue" v-model="form.due"
              :min="todayStr" aria-label="Task due date" />
          </div>
        </div>

        <!-- Priority -->
        <div class="form-group">
          <label class="form-label">Priority</label>
          <div class="priority-selector" role="radiogroup" aria-label="Task priority">
            <div class="priority-option" :class="p.value" v-for="p in priorities" :key="p.value">
              <input type="radio" :id="`pr-${p.value}`" name="taskPriority" :value="p.value" v-model="form.priority" />
              <label :for="`pr-${p.value}`">{{ p.label }}</label>
            </div>
          </div>
        </div>

        <!-- Share section -->
        <div class="form-group" v-if="showShare">
          <label class="form-label">Share with</label>
          <div class="share-section">
            <div class="share-add-row">
              <input class="form-input" type="email" v-model="shareEmail"
                placeholder="Enter email to share with…"
                @keydown.enter.prevent="addShareUser" />
              <button type="button" class="btn btn-outline btn-sm" @click="addShareUser">Add</button>
            </div>
            <div v-if="form.sharedWith.length === 0" class="share-empty">No one added yet.</div>
            <div class="share-user-row" v-for="(u, i) in form.sharedWith" :key="u.email">
              <div class="share-avatar" aria-hidden="true">{{ u.name[0].toUpperCase() }}</div>
              <span class="share-user-name">{{ u.name }}</span>
              <button type="button" class="share-perm" :class="u.perm"
                @click="togglePerm(i)"
                :aria-label="`Change permission for ${u.name}: currently ${u.perm}`">
                {{ u.perm === 'view' ? '👁 View' : '✏️ Edit' }}
              </button>
              <button type="button" class="share-remove" @click="removeShareUser(i)"
                :aria-label="`Remove ${u.name} from shared list`">✕</button>
            </div>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button type="button" class="btn btn-ghost" @click="showShare = !showShare">
          👥 {{ showShare ? 'Hide Share' : 'Share' }}
        </button>
        <button type="button" class="btn btn-ghost" @click="$emit('close')">Cancel</button>
        <button type="button" class="btn btn-primary" @click="saveTask">Save Task</button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch, nextTick } from 'vue'
import { useTaskStore } from '../../stores/tasks'
import { useToast } from '../../composables/useToast'

const props = defineProps({
  open:        { type: Boolean, required: true },
  editingTask: { type: Object,  default: null  }
})
const emit = defineEmits(['close', 'saved'])

const taskStore = useTaskStore()
const { showToast } = useToast()

const todayStr = new Date().toISOString().split('T')[0]
const titleRef = ref(null)
const shareEmail = ref('')
const showShare  = ref(false)

const DEMO_USERS = [
  { email: 'alice@example.com', name: 'Alice M.' },
  { email: 'bob@example.com',   name: 'Bob K.'   },
]

const defaultForm = () => ({
  title: '', desc: '', category: 'work', due: '', priority: 'medium', sharedWith: []
})
const form   = reactive(defaultForm())
const errors = reactive({ title: '' })

const priorities = [
  { value: 'high',   label: '🔴 High'   },
  { value: 'medium', label: '🟡 Medium' },
  { value: 'low',    label: '🟢 Low'    },
]

// Populate form when editing
watch(() => props.editingTask, (task) => {
  if (task) {
    Object.assign(form, {
      title: task.title, desc: task.desc || '',
      category: task.category, due: task.due || '',
      priority: task.priority,
      sharedWith: task.sharedWith ? [...task.sharedWith] : []
    })
    showShare.value = form.sharedWith.length > 0
  } else {
    Object.assign(form, defaultForm())
    showShare.value = false
  }
  errors.title = ''
})

// Focus title when modal opens
watch(() => props.open, (val) => {
  if (val) nextTick(() => titleRef.value?.focus())
})

function saveTask() {
  errors.title = ''
  if (!form.title.trim()) { errors.title = 'Task title is required.'; titleRef.value?.focus(); return }

  if (props.editingTask) {
    taskStore.updateTask(props.editingTask.id, { ...form })
    showToast('Task updated.', 'success')
  } else {
    taskStore.addTask({ ...form })
    showToast('Task created!', 'success')
  }
  emit('saved')
}

function addShareUser() {
  const email = shareEmail.value.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email address.', 'error'); return }
  if (form.sharedWith.find(u => u.email === email)) { showToast('This person is already added.', 'error'); return }
  const known = DEMO_USERS.find(u => u.email === email)
  form.sharedWith.push({ email, name: known?.name || email, perm: 'view' })
  shareEmail.value = ''
  showToast(`Shared with ${known?.name || email}.`, 'success')
}

function togglePerm(i) { form.sharedWith[i].perm = form.sharedWith[i].perm === 'view' ? 'edit' : 'view' }
function removeShareUser(i) { const n = form.sharedWith[i].name; form.sharedWith.splice(i, 1); showToast(`Removed ${n}.`, 'info') }
</script>

<style scoped>
.priority-selector { display: flex; gap: 8px; }
.priority-option { flex: 1; }
.priority-option input[type="radio"] { display: none; }
.priority-option label { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 12px; border: 1.5px solid var(--border); border-radius: var(--radius-sm); font-size: var(--fs-xs); font-weight: 500; cursor: pointer; transition: all var(--transition); }
.priority-option input:checked + label { border-color: var(--accent); background: var(--bg-panel); }
.priority-option.high   input:checked + label { border-color: var(--priority-high);   background: rgba(155,28,28,0.06);  color: var(--priority-high); }
.priority-option.medium input:checked + label { border-color: var(--priority-medium); background: rgba(139,94,0,0.06);   color: var(--priority-medium); }
.priority-option.low    input:checked + label { border-color: var(--priority-low);    background: rgba(26,122,74,0.06);  color: var(--priority-low); }

.share-section { border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; }
.share-add-row { display: flex; gap: 8px; margin-bottom: 10px; }
.share-empty { font-size: 0.8rem; color: var(--text-muted); }
.share-user-row { display: flex; align-items: center; gap: 10px; padding: 6px 0; border-top: 1px solid var(--border); }
.share-avatar { width: 28px; height: 28px; border-radius: 50%; background: var(--bg-panel); display: flex; align-items: center; justify-content: center; font-size: var(--fs-xs); font-weight: 600; flex-shrink: 0; }
.share-user-name { flex: 1; font-size: var(--fs-sm); }
.share-perm { font-size: var(--fs-xs); padding: 3px 10px; border: 1px solid var(--border); border-radius: 999px; background: none; color: var(--text-muted); cursor: pointer; }
.share-perm.edit { background: var(--bg-panel); color: var(--text); }
.share-remove { background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 16px; padding: 2px; }
.share-remove:hover { color: var(--danger); }
</style>
