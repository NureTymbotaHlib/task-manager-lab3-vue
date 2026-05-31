import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'lab3-tasks'

function todayStr() {
  return new Date().toISOString().split('T')[0]
}

const INITIAL_TASKS = [
  {
    id: 1,
    title: 'Підготувати презентацію до захисту',
    description: 'Підготувати слайди для захисту лабораторної роботи №3. Включити опис архітектури, Pinia store та Vue Router. Зробити демонстраційне відео роботи застосунку.',
    category: 'Робота',
    priority: 'high',
    deadline: '2026-05-20',
    completed: false,
    createdAt: '2026-05-10'
  },
  {
    id: 2,
    title: 'Здати лабораторну роботу №2',
    description: 'Завантажити звіт та код до системи Moodle.',
    category: 'Навчання',
    priority: 'high',
    deadline: '2026-05-15',
    completed: false,
    createdAt: '2026-05-10'
  },
  {
    id: 3,
    title: 'Прочитати документацію Vue Router',
    description: 'Ознайомитись із документацією Vue Router: динамічні маршрути, navigation guards, lazy loading.',
    category: 'Навчання',
    priority: 'medium',
    deadline: '2026-06-05',
    completed: false,
    createdAt: '2026-05-15'
  },
  {
    id: 4,
    title: 'Написати unit-тести для store',
    description: 'Написати тести для Pinia store: перевірити всі actions та getters.',
    category: 'Робота',
    priority: 'low',
    deadline: '2026-06-15',
    completed: false,
    createdAt: '2026-05-20'
  },
  {
    id: 5,
    title: 'Купити продукти на тиждень',
    description: 'Зайти до супермаркету після пар.',
    category: 'Особисте',
    priority: 'low',
    deadline: '2026-06-01',
    completed: false,
    createdAt: '2026-05-28'
  },
  {
    id: 6,
    title: 'Налаштувати CI/CD пайплайн',
    description: 'Додати GitHub Actions для автоматичного деплою застосунку.',
    category: 'Робота',
    priority: 'medium',
    deadline: '2026-05-25',
    completed: true,
    createdAt: '2026-05-10'
  },
  {
    id: 7,
    title: 'Повторити матеріал з Pinia',
    description: 'Переглянути лекцію та прочитати розділ про state management.',
    category: 'Навчання',
    priority: 'high',
    deadline: '2026-05-22',
    completed: true,
    createdAt: '2026-05-15'
  },
  {
    id: 8,
    title: 'Ранкова пробіжка',
    description: 'Пробіжка 5 км у парку.',
    category: "Здоров'я",
    priority: 'low',
    deadline: '2026-05-29',
    completed: true,
    createdAt: '2026-05-25'
  }
]

export const useTaskStore = defineStore('tasks', () => {
  // --- state ---
  const stored = (() => {
    try {
      const val = localStorage.getItem(STORAGE_KEY)
      return val ? JSON.parse(val) : null
    } catch {
      return null
    }
  })()

  const tasks = ref(stored || INITIAL_TASKS)

  // persist to localStorage on every change
  watch(tasks, val => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  }, { deep: true })

  // --- getters ---
  const activeTasks = computed(() =>
    tasks.value.filter(t => !t.completed)
  )

  const completedTasks = computed(() =>
    tasks.value.filter(t => t.completed)
  )

  const overdueTasks = computed(() =>
    tasks.value.filter(t => !t.completed && t.deadline < todayStr())
  )

  const upcomingTasks = computed(() => {
    const now   = todayStr()
    const limit = new Date(Date.now() + 3 * 864e5).toISOString().split('T')[0]
    return tasks.value
      .filter(t => !t.completed && t.deadline >= now && t.deadline <= limit)
      .sort((a, b) => a.deadline.localeCompare(b.deadline))
  })

  const tasksByCategory = computed(() => {
    const counts = {}
    tasks.value.forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + 1
    })
    return counts
  })

  // --- actions ---
  function addTask(data) {
    tasks.value.push({ ...data, id: Date.now(), createdAt: todayStr() })
  }

  function updateTask(id, data) {
    const i = tasks.value.findIndex(t => t.id === id)
    if (i !== -1) tasks.value[i] = { ...tasks.value[i], ...data }
  }

  function deleteTask(id) {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  function toggleTask(id) {
    const t = tasks.value.find(t => t.id === id)
    if (t) t.completed = !t.completed
  }

  return {
    tasks,
    activeTasks, completedTasks, overdueTasks, upcomingTasks, tasksByCategory,
    addTask, updateTask, deleteTask, toggleTask
  }
})
