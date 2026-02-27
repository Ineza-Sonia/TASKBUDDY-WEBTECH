<!-- FILE: src/views/LoginView.vue -->
<template>
  <div class="login-page">

    <!-- Skip link target -->
    <a class="skip-link" href="#login-form">Skip to sign-in form</a>

    <!-- ── LEFT: Friendly welcome panel ── -->
    <div class="welcome-panel" role="complementary" aria-label="Welcome message">
      <div class="welcome-inner">
        <RouterLink to="/" class="brand" aria-label="TaskBuddy home">
          <span class="brand-icon" aria-hidden="true">✓</span>
          <span class="brand-name">TaskBuddy</span>
        </RouterLink>

        <div class="welcome-body">
          <h1 class="welcome-heading">Welcome<br>back.</h1>
          <p class="welcome-sub">
            Your tasks are right where you left them.<br>
            Sign in to pick up where you stopped.
          </p>

          <!-- Visual task preview — decorative, aria-hidden -->
          <div class="task-preview" aria-hidden="true">
            <div class="preview-item done">
              <span class="preview-dot"></span>
              <span class="preview-text">Morning run ✓</span>
            </div>
            <div class="preview-item">
              <span class="preview-dot active"></span>
              <span class="preview-text">Prepare presentation</span>
              <span class="preview-tag high">High</span>
            </div>
            <div class="preview-item">
              <span class="preview-dot"></span>
              <span class="preview-text">Submit INSY 8413 assignment</span>
              <span class="preview-tag med">Today</span>
            </div>
            <div class="preview-item done">
              <span class="preview-dot"></span>
              <span class="preview-text">Buy groceries ✓</span>
            </div>
          </div>
        </div>

        <blockquote class="welcome-quote">
          <p>"The secret of getting ahead is getting started."</p>
          <cite>— Mark Twain</cite>
        </blockquote>
      </div>
    </div>

    <!-- ── RIGHT: Sign-in form ── -->
    <div class="form-panel">
      <div class="form-inner" id="login-form">

        <RouterLink to="/" class="back-link" aria-label="Go back to the homepage">
          ← Back to home
        </RouterLink>

        <h2 class="form-heading">Sign in to your account</h2>
        <p class="form-sub">
          New to TaskBuddy?
          <RouterLink to="/register" class="form-link">Create a free account</RouterLink>
        </p>

        <!-- ── DEMO shortcut — very visible for all users ── -->
        <div class="demo-box" role="region" aria-label="Try a demo account">
          <div class="demo-box-header">
            <span class="demo-icon" aria-hidden="true">👋</span>
            <strong>Try the demo — no sign-up needed</strong>
          </div>
          <p class="demo-box-desc">
            Click below to instantly fill in demo credentials and explore the app.
          </p>
          <button
            type="button"
            class="btn-demo"
            @click="fillDemo"
            aria-label="Auto-fill demo account credentials"
          >
            Use demo account
          </button>
        </div>

        <div class="divider" aria-hidden="true">
          <span>or sign in with your account</span>
        </div>

        <!-- Error alert -->
        <div
          v-if="globalError"
          class="error-banner"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <span class="error-icon" aria-hidden="true">⚠</span>
          <span>{{ globalError }}</span>
        </div>

        <form @submit.prevent="handleLogin" novalidate aria-label="Sign in form">

          <!-- Email -->
          <div class="field">
            <label class="field-label" for="loginEmail">
              Email address
              <span class="required-star" aria-hidden="true">*</span>
              <span class="sr-only">(required)</span>
            </label>
            <input
              class="field-input"
              :class="{ 'field-input--error': errors.email, 'field-input--ok': touched.email && !errors.email }"
              type="email"
              id="loginEmail"
              v-model="form.email"
              @blur="touched.email = true"
              placeholder="e.g. you@example.com"
              autocomplete="email"
              autocapitalize="none"
              spellcheck="false"
              aria-required="true"
              :aria-invalid="errors.email ? 'true' : undefined"
              :aria-describedby="errors.email ? 'emailErr' : 'emailHint'"
            />
            <p class="field-hint" id="emailHint">Enter the email address you registered with</p>
            <p v-if="errors.email" class="field-error" id="emailErr" role="alert">
              <span aria-hidden="true">✕ </span>{{ errors.email }}
            </p>
          </div>

          <!-- Password -->
          <div class="field">
            <div class="field-label-row">
              <label class="field-label" for="loginPassword">
                Password
                <span class="required-star" aria-hidden="true">*</span>
                <span class="sr-only">(required)</span>
              </label>
              <a href="#" class="forgot-link" aria-label="Reset your forgotten password">Forgot password?</a>
            </div>

            <div class="input-wrap">
              <input
                class="field-input field-input--pw"
                :class="{ 'field-input--error': errors.password }"
                :type="showPw ? 'text' : 'password'"
                id="loginPassword"
                v-model="form.password"
                @blur="touched.password = true"
                placeholder="Your password"
                autocomplete="current-password"
                aria-required="true"
                :aria-invalid="errors.password ? 'true' : undefined"
                :aria-describedby="errors.password ? 'passwordErr' : 'passwordHint'"
              />
              <!-- Show/hide password button — large touch target -->
              <button
                type="button"
                class="pw-toggle"
                @click="showPw = !showPw"
                :aria-label="showPw ? 'Hide password — currently visible' : 'Show password — currently hidden'"
                :aria-pressed="showPw"
              >
                <span aria-hidden="true">{{ showPw ? 'Hide' : 'Show' }}</span>
              </button>
            </div>
            <p class="field-hint" id="passwordHint">Must be at least 8 characters</p>
            <p v-if="errors.password" class="field-error" id="passwordErr" role="alert">
              <span aria-hidden="true">✕ </span>{{ errors.password }}
            </p>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            class="submit-btn"
            :disabled="loading"
            :aria-busy="loading"
            aria-label="Sign in to your TaskBuddy account"
          >
            <span v-if="loading" class="loading-spinner" aria-hidden="true"></span>
            {{ loading ? 'Signing you in…' : 'Sign In' }}
          </button>

        </form>

        <p class="register-nudge">
          Don't have an account?
          <RouterLink to="/register" class="form-link">Register for free</RouterLink>
        </p>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useTaskStore } from '../stores/tasks'

const router    = useRouter()
const auth      = useAuthStore()
const taskStore = useTaskStore()

const form        = reactive({ email: '', password: '' })
const errors      = reactive({ email: '', password: '' })
const touched     = reactive({ email: false, password: false })
const globalError = ref('')
const showPw      = ref(false)
const loading     = ref(false)

// Fill demo credentials instantly
function fillDemo() {
  form.email    = 'demo@taskbuddy.com'
  form.password = 'Demo1234!'
  errors.email  = ''
  errors.password = ''
  globalError.value = ''
}

function validate() {
  errors.email    = ''
  errors.password = ''
  let ok = true
  if (!form.email)
    { errors.email = 'Please enter your email address.'; ok = false }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    { errors.email = 'That doesn\'t look like a valid email. Try: you@example.com'; ok = false }
  if (!form.password)
    { errors.password = 'Please enter your password.'; ok = false }
  else if (form.password.length < 8)
    { errors.password = 'Password must be at least 8 characters long.'; ok = false }
  return ok
}

async function handleLogin() {
  globalError.value = ''
  touched.email    = true
  touched.password = true
  if (!validate()) return

  loading.value = true
  await new Promise(r => setTimeout(r, 600))

  const result = auth.tryLogin(form.email, form.password)
  if (result.success) {
    taskStore.seedSampleTasks()
    router.push('/dashboard')
  } else {
    globalError.value = 'We couldn\'t find an account with those details. Please check your email and password and try again, or use the demo account above.'
  }
  loading.value = false
}
</script>

<style scoped>
/* ── Screen reader only ── */
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}

/* ── Skip link ── */
.skip-link {
  position: absolute; top: -100%; left: 16px;
  background: var(--accent); color: var(--text-inverse);
  padding: 10px 18px; border-radius: 6px; font-weight: 700;
  z-index: 9999; text-decoration: none;
  transition: top 0.2s;
}
.skip-link:focus { top: 16px; }

/* ── Layout: two columns on desktop, stacked on mobile ── */
.login-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: var(--bg);
}

/* ═══════════════════════════════
   WELCOME PANEL (left)
   Theme-aware: uses CSS variables
═══════════════════════════════ */
.welcome-panel {
  background: var(--text);       /* #111 in light, #F0F0EC in dark */
  color: var(--text-inverse);    /* #FAFAF8 in light, #111 in dark */
  display: flex; align-items: center; justify-content: center;
  padding: 48px 48px 48px 56px;
  position: relative; overflow: hidden;
}
/* Subtle texture */
.welcome-panel::before {
  content: '';
  position: absolute; inset: 0; pointer-events: none;
  background: repeating-linear-gradient(
    135deg, transparent, transparent 48px,
    rgba(128,128,128,0.04) 48px, rgba(128,128,128,0.04) 49px
  );
}
.welcome-inner { position: relative; max-width: 380px; width: 100%; }

/* Brand */
.brand {
  display: inline-flex; align-items: center; gap: 10px;
  text-decoration: none; margin-bottom: 48px;
}
.brand-icon {
  width: 32px; height: 32px; border-radius: 8px;
  background: var(--text-inverse); color: var(--text);
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; font-weight: 900;
}
.brand-name {
  font-family: var(--font-display);
  font-size: 1.25rem; font-weight: 900;
  color: var(--text-inverse);
  letter-spacing: -0.02em;
}

/* Heading */
.welcome-body { margin-bottom: 40px; }
.welcome-heading {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 4vw, 3rem);
  font-weight: 900; line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--text-inverse);
  margin-bottom: 16px;
}
.welcome-sub {
  font-size: var(--fs-sm); line-height: 1.7;
  color: var(--text-inverse); opacity: 0.7;
  margin-bottom: 28px;
}

/* Task preview cards */
.task-preview { display: flex; flex-direction: column; gap: 8px; }
.preview-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 14px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 8px;
  font-size: var(--fs-sm); color: var(--text-inverse);
}
[data-theme="dark"] .preview-item {
  background: rgba(0,0,0,0.12);
  border-color: rgba(0,0,0,0.2);
}
.preview-item.done { opacity: 0.45; }
.preview-dot {
  width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0;
  border: 2px solid rgba(255,255,255,0.35);
}
.preview-dot.active { background: rgba(255,255,255,0.9); border-color: rgba(255,255,255,0.9); }
.preview-text { flex: 1; font-size: 0.8rem; }
.preview-tag {
  font-size: 0.65rem; font-weight: 700; padding: 2px 7px;
  border-radius: 999px; border: 1px solid;
}
.preview-tag.high { color: #FCA5A5; border-color: #FCA5A5; background: rgba(252,165,165,0.1); }
.preview-tag.med  { color: #FCD34D; border-color: #FCD34D; background: rgba(252,211,77,0.1); }

/* Quote */
.welcome-quote {
  border-left: 3px solid rgba(255,255,255,0.2);
  padding-left: 20px; margin: 0;
}
.welcome-quote p {
  font-style: italic; font-size: var(--fs-sm);
  color: var(--text-inverse); opacity: 0.8; margin-bottom: 4px;
}
.welcome-quote cite { font-size: var(--fs-xs); opacity: 0.5; color: var(--text-inverse); }

/* ═══════════════════════════════
   FORM PANEL (right)
   Responds to all themes
═══════════════════════════════ */
.form-panel {
  display: flex; align-items: center; justify-content: center;
  padding: 48px 48px 48px 56px;
  background: var(--bg);
  overflow-y: auto;
}
.form-inner { width: 100%; max-width: 440px; }

.back-link {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: var(--fs-sm); font-weight: 500;
  color: var(--text-muted); text-decoration: none;
  margin-bottom: 36px;
  padding: 8px 0;
  border-bottom: 1px solid transparent;
  transition: color var(--transition), border-color var(--transition);
}
.back-link:hover { color: var(--text); border-color: var(--border); }

/* form heading — h2 because h1 is in the welcome panel */
.form-heading {
  font-family: var(--font-display);
  font-size: 1.75rem; font-weight: 700;
  letter-spacing: -0.02em; color: var(--text);
  margin-bottom: 6px;
}
.form-sub { font-size: var(--fs-sm); color: var(--text-muted); margin-bottom: 28px; }
.form-link { color: var(--text); font-weight: 700; text-decoration: underline; text-underline-offset: 2px; }
.form-link:hover { opacity: 0.75; }

/* ── Demo box ── prominent, welcoming ── */
.demo-box {
  background: var(--bg-panel);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  padding: 18px 20px;
  margin-bottom: 24px;
}
[data-theme="high-contrast"] .demo-box { border-color: var(--accent); }
.demo-box-header {
  display: flex; align-items: center; gap: 8px;
  font-size: var(--fs-sm); font-weight: 700; color: var(--text);
  margin-bottom: 6px;
}
.demo-icon { font-size: 1.1rem; }
.demo-box-desc { font-size: var(--fs-xs); color: var(--text-muted); margin-bottom: 14px; line-height: 1.5; }
.btn-demo {
  width: 100%; padding: 11px 16px;
  background: var(--text); color: var(--bg);
  border: 2px solid var(--text); border-radius: var(--radius-sm);
  font-size: var(--fs-sm); font-weight: 700; cursor: pointer;
  transition: opacity var(--transition), transform var(--transition);
}
.btn-demo:hover { opacity: 0.85; transform: translateY(-1px); }
.btn-demo:active { transform: translateY(0); }

/* ── Divider ── */
.divider {
  display: flex; align-items: center; gap: 12px;
  margin: 4px 0 24px;
  font-size: var(--fs-xs); color: var(--text-muted);
}
.divider::before, .divider::after {
  content: ''; flex: 1; height: 1px; background: var(--border);
}

/* ── Error banner ── */
.error-banner {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 14px 16px;
  background: #FEF2F2; color: #7A1010;
  border: 1.5px solid #FCA5A5;
  border-radius: var(--radius-sm);
  font-size: var(--fs-sm); line-height: 1.5;
  margin-bottom: 20px;
}
[data-theme="dark"] .error-banner { background: #1F0505; color: #FCA5A5; border-color: #7F1D1D; }
[data-theme="high-contrast"] .error-banner { background: transparent; color: var(--danger); border-color: var(--danger); }
.error-icon { font-size: 1rem; flex-shrink: 0; margin-top: 1px; }

/* ── Form fields ── */
.field { margin-bottom: 22px; }

.field-label {
  display: block;
  font-size: var(--fs-sm); font-weight: 700;
  color: var(--text); margin-bottom: 6px;
}
.field-label-row {
  display: flex; align-items: center;
  justify-content: space-between; margin-bottom: 6px;
}
.field-label-row .field-label { margin-bottom: 0; }
.required-star { color: #9B1C1C; margin-left: 2px; font-weight: 900; }
[data-theme="dark"] .required-star { color: #F87171; }
[data-theme="high-contrast"] .required-star { color: var(--accent); }

.field-input {
  width: 100%;
  padding: 13px 16px;
  font-size: var(--fs-base);        /* larger — easier to read */
  background: var(--bg-card);
  color: var(--text);
  border: 2px solid var(--border);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition), box-shadow var(--transition);
  outline: none;
}
.field-input::placeholder { color: var(--text-muted); opacity: 0.6; }
.field-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 4px rgba(17,17,17,0.08);
}
[data-theme="dark"] .field-input:focus { box-shadow: 0 0 0 4px rgba(240,240,236,0.1); }
[data-theme="high-contrast"] .field-input:focus { box-shadow: 0 0 0 4px var(--accent); }
.field-input--error { border-color: #E53E3E !important; }
[data-theme="dark"] .field-input--error { border-color: #F87171 !important; }
.field-input--ok { border-color: #1A7A4A; }
[data-theme="dark"] .field-input--ok { border-color: #34D399; }
.field-input--pw { padding-right: 90px; }  /* room for Show/Hide button */

/* Hint text below input */
.field-hint {
  font-size: var(--fs-xs); color: var(--text-muted);
  margin-top: 5px; line-height: 1.4;
}

/* Field error message */
.field-error {
  font-size: var(--fs-xs); font-weight: 600;
  color: #9B1C1C; margin-top: 6px; line-height: 1.4;
}
[data-theme="dark"] .field-error { color: #F87171; }
[data-theme="high-contrast"] .field-error { color: var(--danger); }

/* Password input wrapper */
.input-wrap { position: relative; }
.pw-toggle {
  position: absolute; right: 4px; top: 50%;
  transform: translateY(-50%);
  /* Large touch target — min 44px wide */
  min-width: 72px; height: 40px;
  padding: 0 12px;
  background: var(--bg-panel); color: var(--text);
  border: 1.5px solid var(--border); border-radius: 6px;
  font-size: var(--fs-xs); font-weight: 700; cursor: pointer;
  transition: background var(--transition), border-color var(--transition);
}
.pw-toggle:hover { background: var(--border); }
.pw-toggle:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }

/* Forgot password link */
.forgot-link {
  font-size: var(--fs-xs); font-weight: 600;
  color: var(--text-muted); text-decoration: underline; text-underline-offset: 2px;
}
.forgot-link:hover { color: var(--text); }

/* ── Submit button ── */
.submit-btn {
  width: 100%; padding: 15px 24px;
  margin-top: 8px;
  background: var(--text); color: var(--bg);
  border: 2px solid var(--text);
  border-radius: var(--radius-sm);
  font-size: var(--fs-md); font-weight: 700; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 10px;
  transition: opacity var(--transition), transform var(--transition);
}
.submit-btn:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
.submit-btn:active:not(:disabled) { transform: translateY(0); }
.submit-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

/* Spinner */
.loading-spinner {
  width: 16px; height: 16px; border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: var(--bg);
  animation: spin 0.7s linear infinite;
}
[data-theme="dark"] .loading-spinner { border-top-color: var(--text); }
@keyframes spin { to { transform: rotate(360deg); } }

.register-nudge {
  text-align: center; margin-top: 24px;
  font-size: var(--fs-sm); color: var(--text-muted);
}

/* ── Responsive ── */
@media (max-width: 900px) {
  .login-page { grid-template-columns: 1fr; }
  .welcome-panel { display: none; }  /* hidden on small screens */
  .form-panel { padding: 40px 24px; }
}
@media (max-width: 480px) {
  .form-panel { padding: 32px 20px; }
  .demo-box { padding: 14px 16px; }
}
</style>
