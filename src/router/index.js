import { createRouter, createWebHashHistory } from 'vue-router'
import TaskListView   from '../views/TaskListView.vue'
import TaskDetailView from '../views/TaskDetailView.vue'
import TaskFormView   from '../views/TaskFormView.vue'
import StatsView      from '../views/StatsView.vue'

const routes = [
  { path: '/',               component: TaskListView   },
  { path: '/tasks/new',      component: TaskFormView   },
  { path: '/tasks/:id',      component: TaskDetailView },
  { path: '/tasks/:id/edit', component: TaskFormView   },
  { path: '/stats',          component: StatsView      },
  { path: '/:pathMatch(.*)*', redirect: '/'            }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
