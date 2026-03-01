import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '../supabase'

import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import DashboardView from '../views/DashboardView.vue'
import CreateEventView from '../views/CreateEventView.vue'
import EventView from '../views/EventView.vue'
import QRScanner from '../components/QRScanner.vue'

const routes = [
  { path: '/', component: LoginView },
  { path: '/register', component: RegisterView },
  { path: '/dashboard', component: DashboardView },
  { path: '/create', component: CreateEventView },
  { path: '/event/:id', component: EventView },
  { path: '/scan/:id', component: QRScanner }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Protect routes
router.beforeEach(async (to, from, next) => {
  const { data } = await supabase.auth.getUser()
  const user = data.user

  if (!user && to.path !== '/' && to.path !== '/register') {
    next('/')
  } else {
    next()
  }
})

export default router