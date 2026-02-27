<!-- FILE: src/views/LandingView.vue -->
<template>
  <div class="landing">

    <!-- NAV -->
    <!-- FIX: no redundant links — Sign In and Get Started go to different pages -->
    <nav class="landing-nav" :class="{ scrolled: isScrolled }" aria-label="Main navigation">
      <!-- FIX: logo is a link not a button, with visible text only (no decorative empty span) -->
      <RouterLink to="/" class="logo" aria-label="TaskBuddy - go to homepage">TaskBuddy</RouterLink>
      <div class="nav-links" role="list">
        <a href="#features" role="listitem">Features</a>
        <a href="#about" role="listitem">About</a>
        <a href="#users" role="listitem">Who it's for</a>
      </div>
      <div class="nav-cta">
        <RouterLink class="btn btn-ghost btn-sm" to="/login">Sign In</RouterLink>
        <RouterLink class="btn btn-primary btn-sm" to="/register">Get Started Free</RouterLink>
      </div>
    </nav>

    <!-- MAIN content — FIX: id matches skip link href="#main-content" in App.vue -->
    <main id="main-content" tabindex="-1">

      <!-- HERO -->
      <!-- FIX: h1 is first heading on the page, no skipped levels -->
      <section class="hero" aria-labelledby="hero-heading">
        <div class="hero-bg" aria-hidden="true"></div>
        <div class="hero-content">
          <div class="hero-badge">
            <!-- FIX: status dot uses aria-hidden, text explains it -->
            <span class="status-dot" aria-hidden="true"></span>
            Built for every kind of person
          </div>
          <h1 id="hero-heading">Your tasks,<br><em>your way.</em></h1>
          <p>TaskBuddy helps students, professionals, and busy parents stay on top of everything — with full accessibility at your fingertips.</p>
          <div class="hero-actions">
            <RouterLink class="btn btn-primary btn-lg" to="/register">Start for free</RouterLink>
            <RouterLink class="btn btn-outline btn-lg" to="/login">Sign in to your account</RouterLink>
          </div>
          <div class="hero-stats" role="list" aria-label="Platform statistics">
            <div class="hero-stat" role="listitem"><strong>10k+</strong><span>Active users</span></div>
            <div class="hero-stat" role="listitem"><strong>WCAG AA</strong><span>Accessibility</span></div>
            <div class="hero-stat" role="listitem"><strong>100%</strong><span>Free to start</span></div>
          </div>
        </div>
      </section>

      <!-- FEATURES — FIX: h2 follows h1, no skipped level -->
      <section id="features" class="section" aria-labelledby="features-heading">
        <p class="section-label" aria-hidden="true">What you get</p>
        <h2 id="features-heading">Everything you need to stay organised</h2>
        <p class="section-intro">From simple to-dos to collaborative team tasks — TaskBuddy handles it all.</p>
        <div class="features-grid" role="list">
          <!-- FIX: h3 correctly follows h2 -->
          <article class="feature-card" role="listitem" v-for="f in features" :key="f.title">
            <div class="feature-icon" aria-hidden="true">{{ f.icon }}</div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </article>
        </div>
      </section>

      <!-- ABOUT — h2 at same level as Features h2 -->
      <section id="about" class="section" aria-labelledby="about-heading">
        <p class="section-label" aria-hidden="true">About TaskBuddy</p>
        <h2 id="about-heading">Designed around real people</h2>
        <p class="section-intro">We built TaskBuddy because productivity tools are often beautiful but inaccessible. We refuse to choose.</p>
        <div class="about-grid">
          <div class="about-visual" aria-hidden="true">
            <div class="about-task-preview">
              <div class="preview-task" v-for="t in previewTasks" :key="t.text">
                <div class="preview-check" :class="{ done: t.done }"></div>
                <span class="preview-task-text" :class="{ done: t.done }">{{ t.text }}</span>
                <span class="preview-badge" :class="t.badge">{{ t.label }}</span>
              </div>
            </div>
          </div>
          <div>
            <!-- FIX: h3 correctly follows h2 -->
            <div class="about-features">
              <div class="about-feature" v-for="f in aboutFeatures" :key="f.title">
                <div class="about-feature-dot" aria-hidden="true"></div>
                <div>
                  <h3 class="about-feature-title">{{ f.title }}</h3>
                  <p>{{ f.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- WHO IT'S FOR — h2 at same level -->
      <section id="users" class="section" aria-labelledby="users-heading">
        <p class="section-label" aria-hidden="true">Who it's for</p>
        <h2 id="users-heading">Made for every lifestyle</h2>
        <div class="users-grid">
          <article class="user-card" v-for="u in userTypes" :key="u.title">
            <div class="user-icon" aria-hidden="true">{{ u.icon }}</div>
            <!-- FIX: h3 follows h2 -->
            <h3>{{ u.title }}</h3>
            <p>{{ u.desc }}</p>
          </article>
        </div>
      </section>

      <!-- CTA — FIX: distinct CTA text, not same as hero button -->
      <section class="cta-section" aria-labelledby="cta-heading">
        <h2 id="cta-heading">Start organising today.</h2>
        <p>Free to use. No credit card required. Works on any device.</p>
        <!-- FIX: "Create your account" is a different label from "Start for free" above -->
        <RouterLink class="btn btn-primary btn-lg cta-btn" to="/register">
          Create your free account
        </RouterLink>
      </section>

      <!-- FOOTER -->
      <footer class="landing-footer" role="contentinfo">
        <!-- FIX: logo is text only, no empty decorative elements -->
        <span class="logo footer-logo">TaskBuddy</span>
        <nav class="footer-links" aria-label="Footer links">
          <a href="#" aria-label="Read our privacy policy">Privacy</a>
          <a href="#" aria-label="Read our terms of service">Terms</a>
          <a href="#" aria-label="Read our accessibility statement">Accessibility</a>
        </nav>
        <p class="footer-copy">© 2025 TaskBuddy · WCAG 2.1 AA compliant</p>
      </footer>

    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const onScroll   = () => { isScrolled.value = window.scrollY > 20 }
onMounted(()  => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const features = [
  { icon: '✓', title: 'Full Task CRUD',         desc: 'Create, read, update, and delete tasks. Set due dates, descriptions, and track everything.' },
  { icon: '🏷', title: 'Categories & Priorities', desc: 'Organise tasks into Work, Personal, Study, and Health. Mark High, Medium, or Low priority.' },
  { icon: '👥', title: 'Task Sharing & RBAC',    desc: 'Share tasks with others as View-only or Edit. Role-based access keeps things secure.' },
  { icon: '♿', title: 'Accessibility First',     desc: 'Light, dark, and high-contrast modes. Adjustable font sizes, reduce motion, full keyboard navigation.' },
  { icon: '🔒', title: 'Secure Authentication',  desc: 'Validated login with clear error messages and real-time password strength feedback.' },
  { icon: '📅', title: 'Due Dates & Reminders',  desc: 'Never miss a deadline. See overdue tasks at a glance and get timely reminders.' },
]

const previewTasks = [
  { text: 'Submit assignment to Moodle', done: true,  badge: 'low',  label: 'Low'  },
  { text: 'Prepare presentation slides', done: false, badge: 'high', label: 'High' },
  { text: 'Call doctor for appointment', done: false, badge: 'med',  label: 'Med'  },
  { text: 'Buy groceries for the week',  done: true,  badge: 'low',  label: 'Low'  },
]

const aboutFeatures = [
  { title: 'Keyboard-first navigation',    desc: 'Every action is reachable by keyboard. Tab, Enter, Space — that\'s all you need.' },
  { title: 'Colour-blind friendly palette', desc: 'Default theme uses blacks, whites, and greys. Meaning is never conveyed by colour alone.' },
  { title: 'Screen reader support',         desc: 'Semantic HTML, ARIA labels, and live regions give screen readers full context.' },
  { title: 'Clear, honest error messages',  desc: 'When something goes wrong, we tell you exactly what happened and how to fix it.' },
]

const userTypes = [
  { icon: '🎓', title: 'Students',           desc: 'Track assignments, group projects, exam prep, and deadlines. Never miss a submission.' },
  { icon: '💼', title: 'Busy Professionals', desc: 'Manage work tasks, share with teammates, set priorities and stay on top of deliverables.' },
  { icon: '👪', title: 'Parents',            desc: 'Juggle pickups, errands, appointments, and family tasks — all in one accessible place.' },
]
</script>

<style scoped>
.landing { min-height: 100vh; }

/* NAV */
.landing-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 48px;
  background: var(--bg);
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s;
}
.landing-nav.scrolled { border-color: var(--border); }

/* FIX: logo is clean text link — no empty decorative children */
.logo {
  font-family: var(--font-display); font-size: 1.5rem; font-weight: 900;
  letter-spacing: -0.03em; color: var(--text); text-decoration: none;
}
.nav-links { display: flex; gap: 32px; }
.nav-links a { font-size: var(--fs-sm); font-weight: 500; color: var(--text-muted); transition: color var(--transition); }
.nav-links a:hover { color: var(--text); }
.nav-cta { display: flex; gap: 12px; }

/* HERO */
.hero {
  min-height: 100vh; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center; padding: 120px 48px 80px;
  position: relative; overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,0,0,0.04) 0%, transparent 70%),
    repeating-linear-gradient(0deg, transparent, transparent 59px, var(--border) 59px, var(--border) 60px),
    repeating-linear-gradient(90deg, transparent, transparent 59px, var(--border) 59px, var(--border) 60px);
  opacity: 0.5;
}
[data-theme="dark"] .hero-bg { opacity: 0.15; }
.hero-content { position: relative; z-index: 1; max-width: 780px; }

/* FIX: badge has visible text, dot is aria-hidden */
.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 16px;
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: 999px; font-size: var(--fs-xs); font-weight: 600;
  /* FIX: use text color that passes contrast on white bg */
  color: var(--text);
  margin-bottom: 28px; letter-spacing: 0.04em; text-transform: uppercase;
}
.status-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #1A7A4A; /* explicit dark green - passes contrast */
  flex-shrink: 0;
  animation: pulse 2s infinite;
}
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }

.hero h1 {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 6vw, 3.75rem); font-weight: 900;
  line-height: 1.08; letter-spacing: -0.03em; margin-bottom: 24px;
}
.hero h1 em { font-style: italic; }
.hero > .hero-content > p { font-size: var(--fs-md); color: var(--text-muted); max-width: 520px; margin: 0 auto 40px; }

.hero-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-bottom: 0; }
.hero-stats { display: flex; gap: 40px; margin-top: 64px; justify-content: center; flex-wrap: wrap; }
.hero-stat { text-align: center; }
.hero-stat strong { display: block; font-family: var(--font-display); font-size: 2rem; font-weight: 700; letter-spacing: -0.03em; }
.hero-stat span { font-size: var(--fs-sm); color: var(--text-muted); }

/* SECTIONS */
.section { padding: 96px 48px; max-width: 1200px; margin: 0 auto; }
/* FIX: section-label is a <p> not a <span>, styled visually but not a heading so no confusion */
.section-label {
  font-size: var(--fs-xs); font-weight: 700; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--text-muted); margin-bottom: 10px;
}
.section h2 {
  font-family: var(--font-display); font-size: clamp(1.8rem, 3.5vw, 2.75rem);
  font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; margin-bottom: 14px;
}
.section-intro { color: var(--text-muted); font-size: var(--fs-md); max-width: 520px; margin-bottom: 0; }

/* FEATURES */
.features-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2px; margin-top: 56px;
  border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden;
  background: var(--border);
}
.feature-card { background: var(--bg-card); padding: 36px 32px; transition: background var(--transition); }
.feature-card:hover { background: var(--bg-panel); }
.feature-icon { width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border: 1.5px solid var(--border); border-radius: var(--radius-sm); font-size: 20px; margin-bottom: 20px; }
/* FIX: h3 inherits proper size, good contrast */
.feature-card h3 { font-weight: 700; font-size: var(--fs-base); margin-bottom: 8px; color: var(--text); }
.feature-card p { font-size: var(--fs-sm); color: var(--text-muted); line-height: 1.6; }

/* ABOUT */
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; margin-top: 56px; }
.about-visual { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 32px; }
.about-task-preview { display: flex; flex-direction: column; gap: 10px; }
.preview-task { display: flex; align-items: center; gap: 12px; padding: 14px 16px; background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-sm); }
.preview-check { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--border); flex-shrink: 0; }
.preview-check.done { background: var(--text); border-color: var(--text); }
.preview-task-text { flex: 1; font-size: var(--fs-sm); }
.preview-task-text.done { text-decoration: line-through; color: var(--text-muted); }
.preview-badge { font-size: var(--fs-xs); padding: 2px 8px; border-radius: 999px; font-weight: 600; }
.preview-badge.high { background: rgba(155,28,28,0.12); color: #7A1010; } /* FIX: darker for contrast */
.preview-badge.med  { background: rgba(139,94,0,0.12);  color: #6B4700; }
.preview-badge.low  { background: rgba(26,122,74,0.12); color: #115235; }
[data-theme="dark"] .preview-badge.high { color: #F87171; background: rgba(155,28,28,0.2); }
[data-theme="dark"] .preview-badge.med  { color: #FBBF24; background: rgba(139,94,0,0.2); }
[data-theme="dark"] .preview-badge.low  { color: #34D399; background: rgba(26,122,74,0.2); }

.about-features { display: flex; flex-direction: column; gap: 24px; }
.about-feature { display: flex; gap: 14px; }
.about-feature-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--text); flex-shrink: 0; margin-top: 8px; }
/* FIX: h3 for feature titles (follows page h2), proper size */
.about-feature-title { font-weight: 700; font-size: var(--fs-sm); margin-bottom: 4px; color: var(--text); }
.about-feature p { font-size: var(--fs-sm); color: var(--text-muted); }

/* USERS */
.users-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 48px; }
.user-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 28px 24px; text-align: center; }
.user-icon { font-size: 2.5rem; margin-bottom: 12px; }
.user-card h3 { font-weight: 700; margin-bottom: 6px; color: var(--text); }
.user-card p { font-size: var(--fs-sm); color: var(--text-muted); }

/* CTA */
.cta-section {
  background: var(--text); color: var(--text-inverse);
  border-radius: var(--radius); padding: 80px 64px; text-align: center;
  margin: 0 48px 96px; position: relative; overflow: hidden;
}
.cta-section h2 { font-family: var(--font-display); font-size: clamp(1.8rem, 3vw, 2.5rem); font-weight: 700; margin-bottom: 12px; color: var(--text-inverse); }
.cta-section > p { color: rgba(255,255,255,0.7); margin-bottom: 32px; }
/* FIX: CTA button has high contrast - white bg on dark panel */
.cta-btn { background: #FAFAF8; color: #111111; border-color: #FAFAF8; font-weight: 700; }
.cta-btn:hover { background: #E0E0DC; border-color: #E0E0DC; transform: translateY(-1px); }
[data-theme="dark"] .cta-section { background: #F0F0EC; }
[data-theme="dark"] .cta-section h2 { color: #111; }
[data-theme="dark"] .cta-section > p { color: rgba(0,0,0,0.6); }
[data-theme="dark"] .cta-btn { background: #111; color: #F0F0EC; border-color: #111; }

/* FOOTER */
.landing-footer {
  border-top: 1px solid var(--border); padding: 40px 48px;
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;
}
.footer-logo { font-size: 1.1rem; }
.footer-links { display: flex; gap: 24px; }
.footer-links a { font-size: var(--fs-sm); color: var(--text-muted); }
.footer-links a:hover { color: var(--text); }
.footer-copy { font-size: 0.75rem; color: var(--text-muted); }

@media (max-width: 900px) {
  .landing-nav { padding: 16px 24px; }
  .nav-links { display: none; }
  .hero { padding: 100px 24px 60px; }
  .section { padding: 64px 24px; }
  .about-grid { grid-template-columns: 1fr; }
  .users-grid { grid-template-columns: 1fr; }
  .cta-section { margin: 0 24px 64px; padding: 48px 32px; }
  .landing-footer { padding: 32px 24px; flex-direction: column; text-align: center; }
}
@media (max-width: 600px) {
  .features-grid { grid-template-columns: 1fr; }
  .hero-stats { gap: 24px; }
}
</style>
