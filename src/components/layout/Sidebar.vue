<!-- FILE: src/components/layout/Sidebar.vue -->
<template>
  <aside
    class="app-sidebar"
    id="appSidebar"
    :class="{ open }"
    aria-label="Application sidebar"
  >
    <!-- HEADER: brand + user -->
    <div class="sidebar-header">
      <div class="sidebar-brand" aria-label="TaskBuddy">
        <span class="sidebar-brand-icon" aria-hidden="true">✓</span>
        <span class="sidebar-brand-name">TaskBuddy</span>
      </div>

      <div class="sidebar-user" :aria-label="`Signed in as ${auth.userName}`">
        <div class="sidebar-avatar" aria-hidden="true">{{ auth.userInitials }}</div>
        <div class="sidebar-user-info">
          <strong class="sidebar-user-name">{{ auth.userName }}</strong>
          <span class="sidebar-user-role">{{ auth.user?.role || 'Member' }}</span>
        </div>
      </div>
    </div>

    <!-- NAV -->
    <nav class="sidebar-nav" aria-label="Dashboard navigation">

      <p class="sidebar-section-label">Navigation</p>
      <button
        v-for="link in navLinks" :key="link.view"
        class="sidebar-link"
        :class="{ active: activeView === link.view && !activeCategory }"
        :aria-current="activeView === link.view && !activeCategory ? 'page' : undefined"
        type="button"
        @click="setView(link.view)"
      >
        <span class="link-icon" aria-hidden="true">{{ link.icon }}</span>
        <span class="link-label">{{ link.label }}</span>
        <span v-if="link.count !== undefined" class="badge-count" aria-label=", {{ link.count }} tasks">
          {{ link.count }}
        </span>
      </button>

      <p class="sidebar-section-label">Categories</p>
      <button
        v-for="cat in categories" :key="cat.value"
        class="sidebar-link"
        :class="{ active: activeCategory === cat.value }"
        :aria-current="activeCategory === cat.value ? 'page' : undefined"
        type="button"
        @click="setCategory(cat.value)"
      >
        <span class="link-icon" aria-hidden="true">{{ cat.icon }}</span>
        <span class="link-label">{{ cat.label }}</span>
        <span class="badge-count" aria-label=", {{ taskStore.countByCategory(cat.value) }} tasks">
          {{ taskStore.countByCategory(cat.value) }}
        </span>
      </button>

      <p class="sidebar-section-label">Account</p>
      <button class="sidebar-link" type="button"
        @click="showToast('Profile settings coming soon!', 'info')">
        <span class="link-icon" aria-hidden="true">⚙️</span>
        <span class="link-label">Profile Settings</span>
      </button>

    </nav>

    <!-- SIGN OUT — always clearly visible -->
    <div class="sidebar-footer">
      <button
        class="signout-btn"
        type="button"
        @click="handleLogout"
        aria-label="Sign out of TaskBuddy"
      >
        <span class="link-icon" aria-hidden="true">→</span>
        <span>Sign Out</span>
      </button>
    </div>

  </aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useTaskStore } from '../../stores/tasks'
import { useToast } from '../../composables/useToast'

defineProps({ open: Boolean })
const emit = defineEmits(['close'])

const router    = useRouter()
const auth      = useAuthStore()
const taskStore = useTaskStore()
const { showToast } = useToast()

const activeView     = ref('all')
const activeCategory = ref(null)

const navLinks = computed(() => [
  { view: 'all',      icon: '📋', label: 'All Tasks', count: taskStore.totalTasks },
  { view: 'today',    icon: '📅', label: 'Today' },
  { view: 'upcoming', icon: '🗓',  label: 'Upcoming' },
  { view: 'shared',   icon: '👥', label: 'Shared with me' },
])

const categories = [
  { value: 'work',     icon: '💼', label: 'Work'     },
  { value: 'personal', icon: '👤', label: 'Personal' },
  { value: 'study',    icon: '📚', label: 'Study'    },
  { value: 'health',   icon: '🏃', label: 'Health'   },
]

function setView(view) {
  activeView.value     = view
  activeCategory.value = null
  emit('close')
}
function setCategory(cat) {
  activeCategory.value = cat
  activeView.value     = 'all'
  emit('close')
}
function handleLogout() {
  auth.logout()
  router.push('/')
}
</script>

<style scoped>
/*
  ─────────────────────────────────────────
  THEME-AWARE SIDEBAR
  All colours use CSS variables so they
  respond to light / dark / high-contrast
  ─────────────────────────────────────────
*/

/* ── Sidebar-specific tokens (override per theme) ── */
:root {
  --sb-bg:          #1C1C1E;
  --sb-bg-hover:    #2C2C2E;
  --sb-bg-active:   #3A3A3C;
  --sb-border:      #3A3A3C;
  --sb-text:        #F2F2F7;
  --sb-text-muted:  #AEAEB2;
  --sb-text-label:  #8E8E93;
  --sb-avatar-bg:   #3A3A3C;
  --sb-badge-bg:    #3A3A3C;
  --sb-badge-text:  #AEAEB2;
  --sb-brand-accent:#FFFFFF;
}

[data-theme="light"] {
  --sb-bg:          #1C1C1E;
  --sb-bg-hover:    #2C2C2E;
  --sb-bg-active:   #3A3A3C;
  --sb-border:      #3A3A3C;
  --sb-text:        #F2F2F7;
  --sb-text-muted:  #AEAEB2;
  --sb-text-label:  #8E8E93;
  --sb-avatar-bg:   #48484A;
  --sb-badge-bg:    #3A3A3C;
  --sb-badge-text:  #C7C7CC;
  --sb-brand-accent:#FFFFFF;
}

[data-theme="dark"] {
  --sb-bg:          #000000;
  --sb-bg-hover:    #1C1C1E;
  --sb-bg-active:   #2C2C2E;
  --sb-border:      #2C2C2E;
  --sb-text:        #F2F2F7;
  --sb-text-muted:  #AEAEB2;
  --sb-text-label:  #636366;
  --sb-avatar-bg:   #2C2C2E;
  --sb-badge-bg:    #2C2C2E;
  --sb-badge-text:  #AEAEB2;
  --sb-brand-accent:#F2F2F7;
}

[data-theme="high-contrast"] {
  --sb-bg:          #000000;
  --sb-bg-hover:    #1A1A00;
  --sb-bg-active:   #2A2A00;
  --sb-border:      #FFFFFF;
  --sb-text:        #FFFFFF;
  --sb-text-muted:  #CCCCCC;
  --sb-text-label:  #999999;
  --sb-avatar-bg:   #333300;
  --sb-badge-bg:    #333300;
  --sb-badge-text:  #FFFF00;
  --sb-brand-accent:#FFFF00;
}

/* ── Sidebar shell ── */
.app-sidebar {
  width: var(--sidebar-w);
  background: var(--sb-bg);
  position: fixed; top: 0; left: 0; bottom: 0;
  display: flex; flex-direction: column;
  z-index: 200; overflow-y: auto;
  transition: transform var(--transition), background var(--transition);
  border-right: 1px solid var(--sb-border);
}

/* ── Header ── */
.sidebar-header {
  padding: 22px 18px 18px;
  border-bottom: 1px solid var(--sb-border);
}

.sidebar-brand {
  display: flex; align-items: center; gap: 10px;
  margin-bottom: 20px;
}
.sidebar-brand-icon {
  width: 30px; height: 30px;
  background: var(--sb-brand-accent);
  color: var(--sb-bg);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 900; flex-shrink: 0;
}
[data-theme="high-contrast"] .sidebar-brand-icon { color: #000; }
.sidebar-brand-name {
  font-family: var(--font-display);
  font-size: 1.1rem; font-weight: 900;
  color: var(--sb-text); letter-spacing: -0.02em;
}

.sidebar-user {
  display: flex; align-items: center; gap: 12px;
  padding: 12px 14px;
  background: var(--sb-bg-hover);
  border-radius: var(--radius-sm);
  border: 1px solid var(--sb-border);
}
.sidebar-avatar {
  width: 36px; height: 36px; border-radius: 50%;
  background: var(--sb-avatar-bg);
  display: flex; align-items: center; justify-content: center;
  font-size: var(--fs-sm); font-weight: 700;
  color: var(--sb-text); flex-shrink: 0;
  border: 2px solid var(--sb-border);
}
.sidebar-user-info { min-width: 0; }
.sidebar-user-name {
  display: block;
  font-size: var(--fs-sm); font-weight: 700;
  color: var(--sb-text); line-height: 1.3;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.sidebar-user-role {
  font-size: var(--fs-xs); color: var(--sb-text-muted);
}

/* ── Nav ── */
.sidebar-nav { flex: 1; padding: 14px 12px; }

.sidebar-section-label {
  font-size: 0.67rem; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: var(--sb-text-label);
  padding: 14px 10px 6px;
  margin: 0;
}
/* First label doesn't need top padding */
.sidebar-section-label:first-child { padding-top: 2px; }

.sidebar-link {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  font-size: var(--fs-sm); font-weight: 500;
  color: var(--sb-text-muted);
  transition: background var(--transition), color var(--transition);
  cursor: pointer; border: none; background: none;
  width: 100%; text-align: left;
  margin-bottom: 2px;
}
.sidebar-link:hover {
  background: var(--sb-bg-hover);
  color: var(--sb-text);
}
.sidebar-link.active {
  background: var(--sb-bg-active);
  color: var(--sb-text);
  font-weight: 600;
}
/* High-contrast active state uses brand accent */
[data-theme="high-contrast"] .sidebar-link.active {
  background: var(--sb-brand-accent);
  color: #000000;
}

.link-icon { font-size: 1rem; flex-shrink: 0; width: 20px; text-align: center; }
.link-label { flex: 1; }

.badge-count {
  margin-left: auto; flex-shrink: 0;
  background: var(--sb-badge-bg);
  color: var(--sb-badge-text);
  font-size: 0.65rem; font-weight: 600;
  padding: 2px 7px; border-radius: 999px;
  border: 1px solid var(--sb-border);
}
[data-theme="high-contrast"] .sidebar-link.active .badge-count {
  background: rgba(0,0,0,0.3); color: #000;
}

/* ── Footer / Sign Out ── */
.sidebar-footer {
  padding: 14px 12px;
  border-top: 1px solid var(--sb-border);
}

/*
  Sign Out: clearly visible, full-width button
  with a border so it always stands out
*/
.signout-btn {
  display: flex; align-items: center; gap: 10px;
  width: 100%; padding: 11px 14px;
  border-radius: var(--radius-sm);
  /* Solid border makes it always visible regardless of theme */
  border: 1.5px solid var(--sb-border);
  background: transparent;
  color: var(--sb-text);
  font-size: var(--fs-sm); font-weight: 600;
  cursor: pointer;
  transition: all var(--transition);
}
.signout-btn:hover {
  background: #FF3B3020;
  border-color: #FF6B6B;
  color: #FF6B6B;
}
[data-theme="high-contrast"] .signout-btn {
  border-color: #FFFFFF;
  color: #FFFFFF;
}
[data-theme="high-contrast"] .signout-btn:hover {
  background: #FF000033;
  border-color: #FF4444;
  color: #FF4444;
}

/* ── Mobile ── */
@media (max-width: 900px) {
  .app-sidebar { transform: translateX(-100%); }
  .app-sidebar.open { transform: translateX(0); box-shadow: 4px 0 24px rgba(0,0,0,0.3); }
}
</style>
