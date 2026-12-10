import { createRouter, createWebHistory } from 'vue-router'
import { useNavStore } from '@/stores/nav.ts'
import HomeView from '@/views/HomeView.vue'
import CVView from '@/views/CVView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/cv',
      name: 'cv',
      component: CVView
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/views/SettingsView.vue') // lazy load (only if visited)
    },
    {
      path: '/experiences',
      name: 'experiences',
      component: () => import('@/views/ExperiencesView.vue') // lazy load (only if visited)
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  useNavStore().pageSlug = to.name as string
})

export default router
