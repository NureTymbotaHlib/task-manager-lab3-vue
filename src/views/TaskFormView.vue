<template>
  <div class="container">
    <RouterLink
      :to="isEdit ? '/tasks/' + route.params.id : '/'"
      class="back-link"
    >{{ isEdit ? '← Назад до деталей' : '← Назад до списку' }}</RouterLink>

    <h2 class="form-title">{{ isEdit ? 'Редагування задачі' : 'Нова задача' }}</h2>

    <div class="task-form">
      <div class="form-group">
        <label>Назва задачі</label>
        <input
          v-model="form.title"
          type="text"
          class="form-input"
          :class="{ error: errors.title }"
          placeholder="Введіть назву задачі"
        />
        <span v-if="errors.title" class="error-msg">{{ errors.title }}</span>
      </div>

      <div class="form-group">
        <label>Опис</label>
        <textarea
          v-model="form.description"
          class="form-input"
          rows="4"
          placeholder="Опис задачі (необов'язково)"
        />
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Категорія</label>
          <select v-model="form.category" class="form-input">
            <option value="Робота">Робота</option>
            <option value="Навчання">Навчання</option>
            <option value="Особисте">Особисте</option>
            <option value="Здоров'я">Здоров'я</option>
          </select>
        </div>
        <div class="form-group">
          <label>Пріоритет</label>
          <select v-model="form.priority" class="form-input">
            <option value="high">Високий</option>
            <option value="medium">Середній</option>
            <option value="low">Низький</option>
          </select>
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Дедлайн</label>
          <input
            v-model="form.deadline"
            type="date"
            class="form-input"
            :class="{ error: errors.deadline }"
          />
          <span v-if="errors.deadline" class="error-msg">{{ errors.deadline }}</span>
        </div>
        <div class="form-group" v-if="isEdit">
          <label>Статус</label>
          <select v-model="form.completed" class="form-input">
            <option :value="false">Активна</option>
            <option :value="true">Виконано</option>
          </select>
        </div>
      </div>

      <div class="form-actions">
        <RouterLink
          :to="isEdit ? '/tasks/' + route.params.id : '/'"
          class="btn-cancel"
        >Скасувати</RouterLink>
        <button class="btn-submit" @click="handleSubmit">
          {{ isEdit ? 'Зберегти зміни' : 'Зберегти задачу' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'

const route  = useRoute()
const router = useRouter()
const store  = useTaskStore()

const isEdit = computed(() => route.path.endsWith('/edit'))

const form = ref({
  title:       '',
  description: '',
  category:    'Робота',
  priority:    'medium',
  deadline:    '',
  completed:   false
})
const errors = ref({ title: '', deadline: '' })

onMounted(() => {
  if (isEdit.value) {
    const task = store.tasks.find(t => t.id === Number(route.params.id))
    if (task) {
      form.value = {
        title:       task.title,
        description: task.description,
        category:    task.category,
        priority:    task.priority,
        deadline:    task.deadline,
        completed:   task.completed
      }
    } else {
      router.push('/')
    }
  }
})

function validate() {
  errors.value = { title: '', deadline: '' }
  let ok = true

  if (!form.value.title.trim()) {
    errors.value.title = "Назва є обов'язковою"
    ok = false
  }

  const today = new Date().toISOString().split('T')[0]
  if (!form.value.deadline) {
    errors.value.deadline = 'Вкажіть дедлайн'
    ok = false
  } else if (!isEdit.value && form.value.deadline < today) {
    errors.value.deadline = 'Дедлайн не може бути у минулому'
    ok = false
  }

  return ok
}

function handleSubmit() {
  if (!validate()) return

  const data = {
    title:       form.value.title.trim(),
    description: form.value.description.trim(),
    category:    form.value.category,
    priority:    form.value.priority,
    deadline:    form.value.deadline,
    completed:   form.value.completed
  }

  if (isEdit.value) {
    store.updateTask(Number(route.params.id), data)
    router.push('/tasks/' + route.params.id)
  } else {
    store.addTask(data)
    router.push('/')
  }
}
</script>

<style scoped>
.back-link { display: inline-block; color: var(--accent); font-size: 14px; margin-bottom: 20px; }
.back-link:hover { text-decoration: underline; }

.form-title { font-size: 22px; font-weight: 700; margin-bottom: 24px; }

.task-form {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
}

.form-group { margin-bottom: 16px; flex: 1; }
.form-group label {
  display: block; font-size: 13px;
  color: var(--text-muted); margin-bottom: 6px;
}

.form-row { display: flex; gap: 16px; }

.form-input {
  width: 100%;
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 10px 12px;
  border-radius: var(--radius);
  font-size: 14px;
  transition: border-color 0.2s;
}
.form-input:focus { outline: none; border-color: var(--accent); }
.form-input.error { border-color: var(--danger); }
.form-input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.6); }
textarea.form-input { resize: vertical; min-height: 100px; }

.error-msg { display: block; color: var(--danger); font-size: 12px; margin-top: 4px; }

.form-actions {
  display: flex; justify-content: flex-end;
  gap: 12px; margin-top: 8px;
}

.btn-cancel {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-muted);
  padding: 10px 20px; border-radius: var(--radius);
  font-size: 14px; transition: all 0.2s;
}
.btn-cancel:hover { border-color: var(--text-muted); color: var(--text); }

.btn-submit {
  background: var(--accent); color: #fff;
  padding: 10px 20px; border-radius: var(--radius);
  font-size: 14px; font-weight: 600; transition: background 0.2s;
}
.btn-submit:hover { background: var(--accent-hover); }
</style>
