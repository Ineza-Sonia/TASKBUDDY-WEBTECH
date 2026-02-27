<!-- FILE: src/App.vue -->
<template>
  <div id="app-root">
    <!--
      FIX: Skip link points to #main-content.
      Each view that has a <main id="main-content"> will receive focus.
      The href="#main-content" will work as long as the rendered page has that ID.
    -->
    <a class="skip-link" href="#main-content">Skip to main content</a>

    <RouterView />

    <!-- Global toast notifications -->
    <div class="toast-container" aria-live="polite" aria-atomic="true" id="toastContainer"></div>

    <!-- Global Accessibility Panel (shown on all pages) -->
    <AccessibilityPanel />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import AccessibilityPanel from './components/layout/AccessibilityPanel.vue'

onMounted(() => {
  const theme    = localStorage.getItem('tb-theme')    || 'light'
  const fontSize = localStorage.getItem('tb-fontsize') || 'medium'
  const motion   = localStorage.getItem('tb-motion')   || 'full'
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.setAttribute('data-font-size', fontSize)
  document.documentElement.setAttribute('data-motion', motion)
})
</script>
