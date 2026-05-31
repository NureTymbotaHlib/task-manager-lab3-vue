<template>
  <div class="app">
    <header class="navbar">
      <div class="navbar-inner">
        <span class="brand">Менеджер задач</span>
        <nav class="nav-links">
          <RouterLink
            to="/"
            class="nav-link"
            :class="{ active: route.path !== '/stats' }"
          >Задачі</RouterLink>
          <RouterLink
            to="/stats"
            class="nav-link"
            :class="{ active: route.path === '/stats' }"
          >Статистика</RouterLink>
        </nav>
      </div>
    </header>

    <main>
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.fullPath" />
        </Transition>
      </RouterView>
    </main>
  </div>
</template>

<script setup>
import { RouterView, RouterLink, useRoute } from 'vue-router'
const route = useRoute()
</script>

<style scoped>
.app { min-height: 100vh; }

.navbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 0 24px;
}

.navbar-inner {
  max-width: 900px;
  margin: 0 auto;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
}

.nav-links { display: flex; gap: 24px; }

.nav-link {
  color: var(--text-muted);
  font-size: 15px;
  padding-bottom: 4px;
  border-bottom: 2px solid transparent;
  transition: color 0.2s, border-color 0.2s;
}

.nav-link:hover,
.nav-link.active {
  color: var(--text);
  border-bottom-color: var(--accent);
}
</style>
