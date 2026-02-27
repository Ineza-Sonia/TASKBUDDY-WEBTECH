<!-- FILE: src/views/NotFoundView.vue -->
<template>
  <div class="not-found">
    <div class="not-found-content">
      <div class="not-found-number" aria-hidden="true">404</div>
      <h1>Page not found</h1>
      <p>Looks like this page doesn't exist. Maybe it was deleted, or the URL is wrong.</p>
      <RouterLink class="btn btn-primary" to="/">← Back to home</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.not-found { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 40px; text-align: center; }
.not-found-number { font-family: var(--font-display); font-size: 8rem; font-weight: 900; letter-spacing: -0.05em; color: var(--border); line-height: 1; margin-bottom: 16px; }
.not-found-content h1 { font-family: var(--font-display); font-size: 2rem; font-weight: 700; margin-bottom: 12px; }
.not-found-content p { color: var(--text-muted); margin-bottom: 28px; max-width: 400px; }
</style>
