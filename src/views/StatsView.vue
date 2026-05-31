<template>
  <div class="container">
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-number">{{ store.tasks.length }}</div>
        <div class="stat-label">Всього задач</div>
      </div>
      <div class="stat-card">
        <div class="stat-number accent">{{ store.activeTasks.length }}</div>
        <div class="stat-label">Активних</div>
      </div>
      <div class="stat-card">
        <div class="stat-number success">{{ store.completedTasks.length }}</div>
        <div class="stat-label">Виконано</div>
      </div>
      <div class="stat-card">
        <div class="stat-number danger">{{ store.overdueTasks.length }}</div>
        <div class="stat-label">Прострочено</div>
      </div>
    </div>

    <div class="progress-section">
      <div class="progress-header">
        <span>Прогрес виконання</span>
        <span>{{ completionPercent }}%</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: completionPercent + '%' }"></div>
      </div>
    </div>

    <div class="upcoming-section">
      <h3 class="section-title">Найближчі дедлайни (наступні 3 дні)</h3>

      <div v-if="store.upcomingTasks.length === 0" class="empty-state">
        Немає задач із дедлайном у найближчі 3 дні
      </div>

      <ul v-else class="upcoming-list">
        <li
          v-for="task in store.upcomingTasks"
          :key="task.id"
          class="upcoming-item"
        >
          <span class="upcoming-title">{{ task.title }}</span>
          <div class="upcoming-right">
            <span class="tag" :style="{ background: categoryColor(task.category) }">
              {{ task.category }}
            </span>
            <span class="upcoming-date">{{ formatShort(task.deadline) }}</span>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const store = useTaskStore()

const completionPercent = computed(() => {
  if (store.tasks.length === 0) return 0
  return Math.round(store.completedTasks.length / store.tasks.length * 100)
})

const CAT_COLORS = {
  'Робота':   '#3498db', 'Навчання': '#9b59b6',
  'Особисте': '#27ae60', "Здоров'я": '#e74c3c'
}
function categoryColor(c) { return CAT_COLORS[c] || '#7f8c8d' }

function formatShort(d) {
  if (!d) return ''
  const [, m, day] = d.split('-')
  return `${day}.${m}`
}
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
}

.stat-number {
  font-size: 40px;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 6px;
}
.stat-number.accent  { color: var(--accent); }
.stat-number.success { color: var(--success); }
.stat-number.danger  { color: var(--danger); }

.stat-label { font-size: 13px; color: var(--text-muted); }

.progress-section {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  margin-bottom: 24px;
}
.progress-header {
  display: flex; justify-content: space-between;
  font-size: 14px; margin-bottom: 10px;
}
.progress-bar {
  height: 8px;
  background: var(--surface-2);
  border-radius: 4px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 4px;
  transition: width 0.5s ease;
}

.section-title { font-size: 16px; font-weight: 600; margin-bottom: 12px; }

.upcoming-list { list-style: none; display: flex; flex-direction: column; gap: 8px; }

.upcoming-item {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
}
.upcoming-title { font-size: 15px; }
.upcoming-right { display: flex; align-items: center; gap: 8px; }

.tag {
  font-size: 12px; padding: 2px 8px;
  border-radius: 12px; color: #fff; font-weight: 500;
}
.upcoming-date { font-size: 13px; color: var(--text-muted); }

.empty-state { color: var(--text-muted); font-size: 14px; padding: 20px 0; }

@media (max-width: 600px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
