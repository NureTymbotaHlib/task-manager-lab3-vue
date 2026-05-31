<template>
  <div class="container">
    <RouterLink to="/" class="back-link">← Назад до списку</RouterLink>

    <div v-if="!task" class="not-found">
      <p>Задачу з таким id не знайдено</p>
      <RouterLink to="/" class="btn-primary">До списку задач</RouterLink>
    </div>

    <template v-else>
      <div class="detail-header">
        <h1 class="task-title" :class="{ 'title-overdue': isOverdue }">{{ task.title }}</h1>
        <div class="task-badges">
          <span class="tag" :style="{ background: categoryColor(task.category) }">
            {{ task.category }}
          </span>
          <span class="tag" :style="{ background: priorityColor(task.priority) }">
            {{ priorityLabel(task.priority) }} пріоритет
          </span>
          <span v-if="isOverdue" class="tag tag-overdue">
            Прострочено: до {{ formatShort(task.deadline) }}
          </span>
        </div>
      </div>

      <div class="detail-grid">
        <div class="detail-field">
          <label>Статус</label>
          <span>{{ task.completed ? 'Виконано' : 'Активна' }}</span>
        </div>
        <div class="detail-field">
          <label>Категорія</label>
          <span>{{ task.category }}</span>
        </div>
        <div class="detail-field">
          <label>Дата створення</label>
          <span>{{ formatFull(task.createdAt) }}</span>
        </div>
        <div class="detail-field">
          <label>Дедлайн</label>
          <span :class="{ 'text-danger': isOverdue }">{{ formatFull(task.deadline) }}</span>
        </div>
      </div>

      <div v-if="task.description" class="description-block">
        <label>Опис</label>
        <p>{{ task.description }}</p>
      </div>

      <div class="detail-actions">
        <RouterLink :to="'/tasks/' + task.id + '/edit'" class="btn-secondary">
          ✎ Редагувати
        </RouterLink>
        <button class="btn-danger" @click="handleDelete">✕ Видалити</button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const route  = useRoute()
const router = useRouter()
const store  = useTaskStore()

const task = computed(() =>
  store.tasks.find(t => t.id === Number(route.params.id))
)

const isOverdue = computed(() =>
  task.value &&
  !task.value.completed &&
  task.value.deadline < new Date().toISOString().split('T')[0]
)

function formatShort(d) {
  if (!d) return ''
  const [, m, day] = d.split('-')
  return `${day}.${m}`
}
function formatFull(d) {
  if (!d) return ''
  const [y, m, day] = d.split('-')
  return `${day}.${m}.${y}`
}

const CAT_COLORS = {
  'Робота':   '#3498db', 'Навчання': '#9b59b6',
  'Особисте': '#27ae60', "Здоров'я": '#e74c3c'
}
function categoryColor(c) { return CAT_COLORS[c] || '#7f8c8d' }
function priorityColor(p) {
  return { high: '#e74c3c', medium: '#f39c12', low: '#27ae60' }[p] || '#7f8c8d'
}
function priorityLabel(p) {
  return { high: 'Високий', medium: 'Середній', low: 'Низький' }[p] || p
}

function handleDelete() {
  if (confirm('Видалити задачу?')) {
    store.deleteTask(task.value.id)
    router.push('/')
  }
}
</script>

<style scoped>
.back-link { display: inline-block; color: var(--accent); font-size: 14px; margin-bottom: 20px; }
.back-link:hover { text-decoration: underline; }

.not-found { text-align: center; padding: 60px 0; }
.not-found p { color: var(--text-muted); margin-bottom: 16px; }

.detail-header { margin-bottom: 24px; }

.task-title { font-size: 24px; font-weight: 700; margin-bottom: 12px; }
.title-overdue { color: #ff7070; }

.task-badges { display: flex; gap: 8px; flex-wrap: wrap; }
.tag {
  font-size: 13px; padding: 3px 10px; border-radius: 12px;
  color: #fff; font-weight: 500;
}
.tag-overdue { background: var(--danger) !important; }

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  margin-bottom: 16px;
}
.detail-field label {
  display: block; font-size: 12px;
  color: var(--text-muted); margin-bottom: 4px;
}
.detail-field span { font-size: 16px; font-weight: 500; }
.text-danger { color: var(--danger); }

.description-block {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  margin-bottom: 24px;
}
.description-block label {
  display: block; font-size: 12px;
  color: var(--text-muted); margin-bottom: 8px;
}
.description-block p { line-height: 1.6; }

.detail-actions { display: flex; gap: 12px; }

.btn-primary {
  background: var(--accent); color: #fff;
  padding: 10px 20px; border-radius: var(--radius);
  font-size: 14px; font-weight: 600;
}
.btn-secondary {
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 10px 20px; border-radius: var(--radius);
  font-size: 14px; font-weight: 600; transition: all 0.2s;
}
.btn-secondary:hover { border-color: var(--accent); color: var(--accent); }

.btn-danger {
  background: transparent;
  border: 1px solid var(--danger);
  color: var(--danger);
  padding: 10px 20px; border-radius: var(--radius);
  font-size: 14px; font-weight: 600; transition: all 0.2s;
}
.btn-danger:hover { background: var(--danger); color: #fff; }
</style>
