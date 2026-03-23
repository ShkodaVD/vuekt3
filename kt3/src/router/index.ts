import { createRouter, createWebHistory } from 'vue-router'
import DiaryView from '@/views/DiaryView.vue'

const routes = [
  {
    path: '/', name: 'Diary', component: DiaryView
  },
  {
    path: '/home', name: 'Home', component: () => import('@/views/HomePage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router