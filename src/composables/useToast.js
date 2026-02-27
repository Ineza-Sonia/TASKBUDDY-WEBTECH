// FILE: src/composables/useToast.js
export function useToast() {
  function showToast(msg, type = 'info') {
    const container = document.getElementById('toastContainer')
    if (!container) return
    const toast = document.createElement('div')
    toast.className = `toast ${type}`
    const icons = { success: '✓', error: '✕', info: 'ℹ' }
    toast.innerHTML = `<span aria-hidden="true">${icons[type]}</span>${msg}`
    toast.setAttribute('role', 'status')
    container.appendChild(toast)
    setTimeout(() => toast.classList.add('show'), 10)
    setTimeout(() => {
      toast.classList.remove('show')
      setTimeout(() => toast.remove(), 300)
    }, 3200)
  }
  return { showToast }
}
