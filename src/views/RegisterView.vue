<!-- FILE: src/views/RegisterView.vue -->
<template>
  <div class="auth-layout">

    <div class="welcome-panel" role="complementary" aria-label="Why join TaskBuddy">
      <div class="welcome-inner">
        <RouterLink to="/" class="brand" aria-label="TaskBuddy home">
          <span class="brand-icon" aria-hidden="true">✓</span>
          <span class="brand-name">TaskBuddy</span>
        </RouterLink>
        <div class="welcome-body">
          <h1 class="welcome-heading">Get organised<br><em>for free.</em></h1>
          <p class="welcome-sub">Join thousands of students, professionals, and parents who use TaskBuddy every day.</p>
          <ul class="welcome-bullets" aria-label="Key features">
            <li><span aria-hidden="true">✓</span> Full task management with categories &amp; priorities</li>
            <li><span aria-hidden="true">✓</span> Share tasks with view or edit permissions</li>
            <li><span aria-hidden="true">✓</span> Works in dark, light, and high-contrast modes</li>
            <li><span aria-hidden="true">✓</span> Fully keyboard and screen reader accessible</li>
          </ul>
        </div>
        <blockquote class="welcome-quote">
          <p>"For every minute spent organising, an hour is earned."</p>
          <cite>— Benjamin Franklin</cite>
        </blockquote>
      </div>
    </div>

    <div class="auth-form-panel">
      <div class="auth-form-box">
        <RouterLink class="auth-back" to="/">← Back to home</RouterLink>

        <h2>Create Account</h2>
        <p class="subtitle">
          Already have an account? <RouterLink to="/login">Sign in</RouterLink>
        </p>

        <div v-if="globalError" class="alert alert-error visible" role="alert" aria-live="assertive">
          ⚠ {{ globalError }}
        </div>

        <form @submit.prevent="handleRegister" novalidate>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="regFirst">First name</label>
              <input class="form-input" :class="{ error: errors.first }" type="text" id="regFirst"
                v-model="form.first" placeholder="e.g. John"
                autocomplete="given-name" aria-required="true"
                :aria-describedby="errors.first ? 'regFirstErr' : undefined" />
              <p v-if="errors.first" class="field-error visible" id="regFirstErr" role="alert">{{ errors.first }}</p>
            </div>
            <div class="form-group">
              <label class="form-label" for="regLast">Last name</label>
              <input class="form-input" :class="{ error: errors.last }" type="text" id="regLast"
                v-model="form.last" placeholder="e.g. Doe"
                autocomplete="family-name" aria-required="true"
                :aria-describedby="errors.last ? 'regLastErr' : undefined" />
              <p v-if="errors.last" class="field-error visible" id="regLastErr" role="alert">{{ errors.last }}</p>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="regEmail">Email address</label>
            <div class="input-wrapper">
              <span class="input-icon" aria-hidden="true">@</span>
              <input class="form-input" :class="{ error: errors.email }" type="email" id="regEmail"
                v-model="form.email" placeholder="you@example.com"
                autocomplete="email" aria-required="true"
                :aria-describedby="errors.email ? 'regEmailErr' : undefined" />
            </div>
            <p v-if="errors.email" class="field-error visible" id="regEmailErr" role="alert">{{ errors.email }}</p>
          </div>

          <div class="form-group">
            <label class="form-label" for="regPassword">Password</label>
            <!-- FIX: hint is linked via aria-describedby, not a floating label -->
            <p class="form-hint" id="regPwHint">
              At least 8 characters, one uppercase letter, one number, one symbol
            </p>
            <div class="input-wrapper">
              <span class="input-icon" aria-hidden="true">🔒</span>
              <input class="form-input" :class="{ error: errors.password }"
                :type="showPw ? 'text' : 'password'" id="regPassword"
                v-model="form.password"
                placeholder="Create a strong password"
                autocomplete="new-password" aria-required="true"
                aria-describedby="regPwHint"
                :aria-invalid="!!errors.password"
                @input="checkStrength" />
              <button type="button" class="input-toggle"
                @click="showPw = !showPw"
                :aria-label="showPw ? 'Hide password' : 'Show password'">
                <span aria-hidden="true">{{ showPw ? '🙈' : '👁' }}</span>
              </button>
            </div>
            <!-- Strength meter -->
            <div class="password-strength"
              role="meter" aria-label="Password strength"
              :aria-valuenow="strength.score" aria-valuemin="0" aria-valuemax="4">
              <div class="password-strength-bar"
                :style="{ width: strength.width, background: strength.color }"></div>
            </div>
            <!-- Visible text label for screen readers -->
            <p class="strength-label" :style="{ color: strength.color }" aria-live="polite">
              {{ strength.label }}
            </p>
            <p v-if="errors.password" class="field-error visible" id="regPasswordErr" role="alert">{{ errors.password }}</p>
          </div>

          <div class="form-group">
            <label class="form-label" for="regConfirm">Confirm password</label>
            <div class="input-wrapper">
              <span class="input-icon" aria-hidden="true">🔒</span>
              <input class="form-input" :class="{ error: errors.confirm }"
                :type="showPw ? 'text' : 'password'" id="regConfirm"
                v-model="form.confirm"
                placeholder="Repeat your password"
                autocomplete="new-password" aria-required="true"
                :aria-invalid="!!errors.confirm"
                :aria-describedby="errors.confirm ? 'regConfirmErr' : undefined" />
            </div>
            <p v-if="errors.confirm" class="field-error visible" id="regConfirmErr" role="alert">{{ errors.confirm }}</p>
          </div>

          <button type="submit" class="btn btn-primary btn-lg auth-submit" :disabled="loading">
            {{ loading ? 'Creating account…' : 'Create Account' }}
          </button>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useTaskStore } from '../stores/tasks'
import { useToast } from '../composables/useToast'

const router    = useRouter()
const auth      = useAuthStore()
const taskStore = useTaskStore()
const { showToast } = useToast()

const form        = reactive({ first: '', last: '', email: '', password: '', confirm: '' })
const errors      = reactive({ first: '', last: '', email: '', password: '', confirm: '' })
const globalError = ref('')
const showPw      = ref(false)
const loading     = ref(false)
const strength    = reactive({ label: '', width: '0%', color: '', score: 0 })

function checkStrength() {
  const pw = form.password
  if (!pw) { strength.label = ''; strength.width = '0%'; strength.score = 0; return }
  const checks = [pw.length >= 8, /[A-Z]/.test(pw), /[0-9]/.test(pw), /[^A-Za-z0-9]/.test(pw)]
  const score  = checks.filter(Boolean).length
  const levels = [
    { label: 'Very weak', width: '15%', color: '#9B1C1C' },
    { label: 'Weak',      width: '35%', color: '#C05621' },
    { label: 'Good',      width: '65%', color: '#8B5E00' },
    { label: 'Strong',    width: '100%', color: '#1A7A4A' },
  ]
  Object.assign(strength, { ...levels[score - 1] || levels[0], score })
}

function validate() {
  Object.keys(errors).forEach(k => errors[k] = '')
  let ok = true
  if (!form.first)  { errors.first = 'First name is required.'; ok = false }
  if (!form.last)   { errors.last  = 'Last name is required.';  ok = false }
  if (!form.email)  { errors.email = 'Email address is required.'; ok = false }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    { errors.email = 'Please enter a valid email address (e.g. you@example.com).'; ok = false }
  if (!form.password) { errors.password = 'Password is required.'; ok = false }
  else if (form.password.length < 8)       { errors.password = 'Password must be at least 8 characters.'; ok = false }
  else if (!/[A-Z]/.test(form.password))   { errors.password = 'Password needs at least one uppercase letter (A–Z).'; ok = false }
  else if (!/[0-9]/.test(form.password))   { errors.password = 'Password needs at least one number (0–9).'; ok = false }
  else if (!/[^A-Za-z0-9]/.test(form.password)) { errors.password = 'Password needs at least one symbol (e.g. !, @, #).'; ok = false }
  if (!form.confirm) { errors.confirm = 'Please confirm your password.'; ok = false }
  else if (form.password !== form.confirm) { errors.confirm = 'Passwords do not match. Please check and try again.'; ok = false }
  return ok
}

async function handleRegister() {
  globalError.value = ''
  if (!validate()) return
  loading.value = true
  await new Promise(r => setTimeout(r, 500))

  const initials = (form.first[0] + form.last[0]).toUpperCase()
  // FIX: save account with password so login can verify it later
  auth.register({
    name: `${form.first} ${form.last}`,
    email: form.email.trim().toLowerCase(),
    password: form.password,   // stored locally (no backend)
    initials,
    role: 'Member'
  })
  taskStore.seedSampleTasks()
  showToast('Account created! Welcome to TaskBuddy.', 'success')
  router.push('/dashboard')
  loading.value = false
}
</script>

<style scoped>
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

.auth-layout { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; }

/* Welcome panel — theme-aware (same as Login) */
.welcome-panel { background: var(--text); color: var(--text-inverse); display: flex; align-items: center; justify-content: center; padding: 48px 48px 48px 56px; position: relative; overflow: hidden; }
.welcome-panel::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(135deg, transparent, transparent 48px, rgba(128,128,128,0.04) 48px, rgba(128,128,128,0.04) 49px); }
.welcome-inner { position: relative; max-width: 380px; width: 100%; }
.brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; margin-bottom: 40px; }
.brand-icon { width: 32px; height: 32px; border-radius: 8px; background: var(--text-inverse); color: var(--text); display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 900; }
.brand-name { font-family: var(--font-display); font-size: 1.25rem; font-weight: 900; color: var(--text-inverse); letter-spacing: -0.02em; }
.welcome-body { margin-bottom: 36px; }
.welcome-heading { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 900; line-height: 1.1; letter-spacing: -0.03em; color: var(--text-inverse); margin-bottom: 14px; }
.welcome-heading em { font-style: italic; }
.welcome-sub { font-size: var(--fs-sm); line-height: 1.7; color: var(--text-inverse); opacity: 0.7; margin-bottom: 24px; }
.welcome-bullets { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
.welcome-bullets li { display: flex; align-items: flex-start; gap: 10px; font-size: var(--fs-sm); color: var(--text-inverse); opacity: 0.85; line-height: 1.4; }
.welcome-bullets span { flex-shrink: 0; font-weight: 900; }
.welcome-quote { border-left: 3px solid rgba(255,255,255,0.2); padding-left: 20px; margin: 0; }
.welcome-quote p { font-style: italic; font-size: var(--fs-sm); color: var(--text-inverse); opacity: 0.8; margin-bottom: 4px; }
.welcome-quote cite { font-size: var(--fs-xs); opacity: 0.5; color: var(--text-inverse); }

/* Form panel */
.auth-form-panel { display: flex; align-items: flex-start; justify-content: center; padding: 48px 48px 48px 56px; background: var(--bg); overflow-y: auto; }
.auth-form-box { width: 100%; max-width: 440px; padding-top: 16px; }
.auth-back { display: inline-flex; align-items: center; gap: 6px; font-size: var(--fs-sm); font-weight: 500; color: var(--text-muted); text-decoration: none; margin-bottom: 32px; padding: 8px 0; border-bottom: 1px solid transparent; transition: color var(--transition), border-color var(--transition); }
.auth-back:hover { color: var(--text); border-color: var(--border); }
.auth-form-box h2 { font-family: var(--font-display); font-size: 1.75rem; font-weight: 700; margin-bottom: 6px; letter-spacing: -0.02em; }
.subtitle { color: var(--text-muted); font-size: var(--fs-sm); margin-bottom: 28px; }
.subtitle a { color: var(--text); font-weight: 700; text-decoration: underline; text-underline-offset: 2px; }

/* Password strength */
.password-strength { height: 4px; background: var(--border); border-radius: 2px; margin-top: 8px; overflow: hidden; }
.password-strength-bar { height: 100%; border-radius: 2px; transition: width 0.3s, background 0.3s; }
.strength-label { font-size: 0.72rem; margin-top: 4px; min-height: 1em; }

/* Submit */
.auth-submit { width: 100%; justify-content: center; background: var(--text); color: var(--bg); border-color: var(--text); padding: 15px 24px; font-size: var(--fs-md); font-weight: 700; }
.auth-submit:hover:not(:disabled) { opacity: 0.88; }
.auth-submit:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

@media (max-width: 900px) {
  .auth-layout { grid-template-columns: 1fr; }
  .welcome-panel { display: none; }
  .auth-form-panel { padding: 40px 24px; }
}
</style>
