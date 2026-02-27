<!-- FILE: src/components/layout/AccessibilityPanel.vue -->
<template>
  <!-- Floating button -->
  <button class="a11y-btn" id="a11yBtn"
    @click="panelOpen = !panelOpen"
    :aria-expanded="panelOpen"
    aria-controls="a11yPanel"
    aria-label="Open accessibility options">
    ♿
  </button>

  <!-- Panel -->
  <div class="a11y-panel" id="a11yPanel" :class="{ open: panelOpen }"
    role="dialog" aria-label="Accessibility settings">
    <div class="a11y-panel-header">
      <h3>Accessibility</h3>
      <button class="modal-close" @click="panelOpen = false" aria-label="Close accessibility panel">✕</button>
    </div>

    <div class="a11y-panel-body">

      <!-- Theme -->
      <div>
        <div class="a11y-section-title">Colour Theme</div>
        <div class="theme-options" role="radiogroup" aria-label="Colour theme">
          <div class="theme-option" v-for="t in themes" :key="t.value">
            <input type="radio" name="a11y-theme" :id="`th-${t.value}`" :value="t.value" v-model="selectedTheme" />
            <label :for="`th-${t.value}`">
              <div class="theme-swatch" :class="`swatch-${t.value}`" aria-hidden="true"></div>
              {{ t.label }}
            </label>
          </div>
        </div>
      </div>

      <!-- Font size -->
      <div>
        <div class="a11y-section-title">Text Size</div>
        <div class="font-options" role="radiogroup" aria-label="Text size">
          <div class="font-option" v-for="f in fontSizes" :key="f.value">
            <input type="radio" name="a11y-font" :id="`fs-${f.value}`" :value="f.value" v-model="selectedFont" />
            <label :for="`fs-${f.value}`" :style="{ fontSize: f.previewSize }">A</label>
          </div>
        </div>
      </div>

      <!-- Reduce motion -->
      <div class="toggle-row">
        <label for="motionToggle">Reduce Motion</label>
        <button class="toggle" id="motionToggle" :class="{ on: reduceMotion }"
          role="switch" :aria-checked="reduceMotion"
          @click="reduceMotion = !reduceMotion">
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const panelOpen    = ref(false)
const selectedTheme = ref(localStorage.getItem('tb-theme')    || 'light')
const selectedFont  = ref(localStorage.getItem('tb-fontsize') || 'medium')
const reduceMotion  = ref(localStorage.getItem('tb-motion')   === 'reduced')

const themes = [
  { value: 'light',         label: 'Light' },
  { value: 'dark',          label: 'Dark'  },
  { value: 'high-contrast', label: 'High Contrast' },
]
const fontSizes = [
  { value: 'small',   previewSize: '0.7rem'  },
  { value: 'medium',  previewSize: '0.9rem'  },
  { value: 'large',   previewSize: '1.1rem'  },
  { value: 'xlarge',  previewSize: '1.3rem'  },
]

watch(selectedTheme, val => {
  document.documentElement.setAttribute('data-theme', val)
  localStorage.setItem('tb-theme', val)
})
watch(selectedFont, val => {
  document.documentElement.setAttribute('data-font-size', val)
  localStorage.setItem('tb-fontsize', val)
})
watch(reduceMotion, val => {
  document.documentElement.setAttribute('data-motion', val ? 'reduced' : 'full')
  localStorage.setItem('tb-motion', val ? 'reduced' : 'full')
})

// Close on outside click
function handleOutside(e) {
  const btn = document.getElementById('a11yBtn')
  const panel = document.getElementById('a11yPanel')
  if (panelOpen.value && panel && btn && !panel.contains(e.target) && e.target !== btn) {
    panelOpen.value = false
  }
}
document.addEventListener('click', handleOutside)
</script>

<style scoped>
.a11y-btn {
  position: fixed; bottom: 96px; right: 28px;
  width: 44px; height: 44px; border-radius: 50%;
  background: var(--bg-card); border: 1.5px solid var(--border);
  color: var(--text); display: flex; align-items: center; justify-content: center;
  cursor: pointer; z-index: 150; font-size: 18px;
  box-shadow: var(--shadow); transition: all var(--transition);
}
.a11y-btn:hover { box-shadow: var(--shadow-hover); transform: scale(1.05); }

.a11y-panel {
  position: fixed; right: 80px; bottom: 80px; width: 300px;
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: var(--radius); box-shadow: 0 8px 32px rgba(0,0,0,0.15);
  z-index: 400;
  transform: scale(0.9) translateX(20px); transform-origin: bottom right;
  opacity: 0; pointer-events: none; transition: all var(--transition);
}
.a11y-panel.open { transform: scale(1) translateX(0); opacity: 1; pointer-events: all; }

.a11y-panel-header { padding: 16px 18px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
.a11y-panel-header h3 { font-size: var(--fs-sm); font-weight: 600; }
.a11y-panel-body { padding: 16px 18px; display: flex; flex-direction: column; gap: 18px; }
.a11y-section-title { font-size: var(--fs-xs); font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px; }

/* Theme */
.theme-options { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.theme-option input[type="radio"] { display: none; }
.theme-option label { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 8px; border: 1.5px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; font-size: 0.65rem; font-weight: 500; transition: all var(--transition); }
.theme-option input:checked + label { border-color: var(--accent); background: var(--bg-panel); }
.theme-swatch { width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--border); }
.swatch-light { background: #FAFAF8; }
.swatch-dark  { background: #111111; }
.swatch-high-contrast { background: linear-gradient(135deg, #000 50%, #FFFF00 50%); }

/* Font */
.font-options { display: flex; gap: 6px; }
.font-option { flex: 1; }
.font-option input[type="radio"] { display: none; }
.font-option label { display: flex; align-items: center; justify-content: center; padding: 8px; border: 1.5px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; font-weight: 500; transition: all var(--transition); }
.font-option input:checked + label { border-color: var(--accent); background: var(--bg-panel); }

/* Toggle */
.toggle-row { display: flex; align-items: center; justify-content: space-between; }
.toggle-row label { font-size: var(--fs-sm); cursor: pointer; }
.toggle { width: 40px; height: 22px; background: var(--border); border-radius: 999px; position: relative; cursor: pointer; transition: background var(--transition); border: none; flex-shrink: 0; }
.toggle::after { content: ''; width: 16px; height: 16px; background: #fff; border-radius: 50%; position: absolute; top: 3px; left: 3px; transition: transform var(--transition); box-shadow: 0 1px 3px rgba(0,0,0,0.15); }
.toggle.on { background: var(--accent); }
.toggle.on::after { transform: translateX(18px); }

@media (max-width: 900px) {
  .a11y-btn  { bottom: 76px; right: 20px; }
  .a11y-panel { right: 20px; bottom: 100px; }
}
</style>
