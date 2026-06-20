import { createRouter, createWebHistory } from 'vue-router'
import Board from '../components/Board.vue'
const routes=[
  {
    path:'/',
    name: 'Home',
    component: Board
  }
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
