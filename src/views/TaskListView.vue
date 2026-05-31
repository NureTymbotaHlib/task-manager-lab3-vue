<template>
  <div class="container">
    <div class="toolbar">
      <div class="filters">
        <select v-model="filterCategory" class="select">
          <option value="">Усі категорії</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
        <select v-model="filterPriority" class="select">
          <option value="">Усі пріоритети</option>
          <option value="high">Високий</option>
          <option value="medium">Середній</option>
          <option value="low">Низький</option>
        </select>
        <select v-model="sortBy" class="select">
          <option value="deadline">Сортування: дедлайн</option>
          <option value="priority">Сортування: пріоритет</option>
        </select>
      </div>
      <div class="toolbar-right">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Пошук за назвою..."
          class="search-input"
        />
        <RouterLink to="/tasks/new" class="btn-primary">+ Додати задачу</RouterLink>
      </div>
    </div>

    <div v-if="filteredTasks.length === 0" class="empty">
      Задач не знайдено
    </div>

    <ul v-else class="task-list">
      <li
        v-for="task in filteredTasks"
        :key="task.id"
        class="task-item"
        :class="{ overdue: isOverdue(task), completed: task.completed }"
      >
        <button class="toggle-btn" @click="store.toggleTask(task.id)">
          {{ task.completed ? '●' : '○' }}
        </button>

        <div class="task-info" @click="router.push('/tasks/' + task.id)">
          <span class="task-title">{{ task.title }}</span>
          <div class="task-meta">
            <span class="tag" :style="{ background: categoryColor(task.category) }">
              {{ task.category }}
            </span>
            <span class="tag" :style="{ background: priorityColor(task.priority) }">
              {{ priorityLabel(task.priority) }}
            </span>
            <span class="deadline-text" :class="{ 'overdue-text': isOverdue(task) }">
              {{ isOverdue(task) ? 'прострочено: до' : 'до' }}
              {{ formatShort(task.deadline) }}
            </span>
          </div>
        </div>

        <div class="task-actions">
          <button
            class="icon-btn"
            @click.stop="router.push('/tasks/' + task.id + '/edit')"
            title="Редагувати"
          >✎</button>
          <button
            class="icon-btn"
            @click.stop="router.push('/tasks/' + task.id)"
            title="Деталі"
          >◎</button>
          <button
            class="icon-btn danger"
            @click.stop="handleDelete(task.id)"
            title="Видалити"
          >✕</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const store  = useTaskStore()
const router = useRouter()

const filterCategory = ref('')
const filterPriority = ref('')
const sortBy         = ref('deadline')
const searchQuery    = ref('')

const categories = computed(() => [...new Set(store.tasks.map(t => t.category))])

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

const filteredTasks = computed(() => {
  let result = store.tasks.filter(t => {
    if (filterCategory.value && t.category !== filterCategory.value) return false
    if (filterPriority.value && t.priority !== filterPriority.value) return false
    if (searchQuery.value.trim() &&
        !t.title.toLowerCase().includes(searchQuery.value.toLowerCase())) return false
    return true
  })

  return [...result].sort((a, b) =>
    sortBy.value === 'deadline'
      ? a.deadline.localeCompare(b.deadline)
      : PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
  )
})

function todayStr() { return new Date().toISOString().split('T')[0] }
function isOverdue(task) { return !task.completed && task.deadline < todayStr() }

function formatShort(dateStr) {
  if (!dateStr) return ''
  const [, m, d] = dateStr.split('-')
  return `${d}.${m}`
}

const CAT_COLORS = {
  'Робота':    '#3498db',
  'Навчання':  '#9b59b6',
  'Особисте':  '#27ae60',
  "Здоров'я":  '#e74c3c'
}
function categoryColor(cat) { return CAT_COLORS[cat] || '#7f8c8d' }
function priorityColor(p) {
  return { high: '#e74c3c', medium: '#f39c12', low: '#27ae60' }[p] || '#7f8c8d'
}
function priorityLabel(p) {
  return { high: 'Високий', medium: 'Середній', low: 'Низький' }[p] || p
}

function handleDelete(id) {
  if (confirm('Видалити задачу?')) store.deleteTask(id)
}
</script>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}
.filters { display: flex; gap: 8px; flex-wrap: wrap; }
.toolbar-right { display: flex; gap: 8px; align-items: center; }

.select, .search-input {
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 8px 12px;
  border-radius: var(--radius);
  font-size: 14px;
}
.select:focus, .search-input:focus { outline: none; border-color: var(--accent); }

.btn-primary {
  background: var(--accent);
  color: #fff;
  padding: 8px 16px;
  border-radius: var(--radius);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  transition: background 0.2s;
}
.btn-primary:hover { background: var(--accent-hover); }

.task-list { list-style: none; display: flex; flex-direction: column; gap: 8px; }

.task-item {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  transition: border-color 0.2s;
}
.task-item:hover { border-color: var(--accent); }
.task-item.overdue { border-left: 3px solid var(--danger); }

.toggle-btn {
  background: none;
  color: var(--text-muted);
  font-size: 18px;
  padding: 0 4px;
  flex-shrink: 0;
  transition: color 0.2s;
}
.toggle-btn:hover { color: var(--accent); }

.task-info { flex: 1; min-width: 0; cursor: pointer; }

.task-title { display: block; font-size: 15px; margin-bottom: 6px; }
.completed .task-title { text-decoration: line-through; color: var(--text-muted); }
.overdue:not(.completed) .task-title { color: #ff7070; }

.task-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }

.tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 12px;
  color: #fff;
  font-weight: 500;
}

.deadline-text { font-size: 12px; color: var(--text-muted); }
.overdue-text { color: var(--danger); }

.task-actions { display: flex; gap: 4px; flex-shrink: 0; }

.icon-btn {
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text-muted);
  width: 30px;
  height: 30px;
  border-radius: var(--radius);
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.icon-btn:hover { border-color: var(--accent); color: var(--accent); }
.icon-btn.danger:hover { border-color: var(--danger); color: var(--danger); }

.empty {
  text-align: center;
  color: var(--text-muted);
  padding: 60px 0;
  font-size: 16px;
}
</style>
