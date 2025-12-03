import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Reservation from '../views/Reservation.vue'
import Order from '../views/Order.vue'
import AdminLogin from '../views/AdminLogin.vue'

// Employee pages
import EmployeeDashboard from '../views/EmployeeDashboard.vue' // Reservations
import EmployeeOrders from '../views/EmployeeOrders.vue'       // Orders

const routes = [
  { path: '/', component: Home },
  { path: '/reservation', component: Reservation },
  { path: '/order', component: Order },
  { path: '/admin', component: AdminLogin },

  // Redirect base employee route → reservations
  {
    path: '/employee',
    redirect: '/employee/reservations',
    meta: { requiresAdmin: true },
  },

  // Employee dashboard routes
  {
    path: '/employee/reservations',
    component: EmployeeDashboard,
    meta: { requiresAdmin: true }
  },
  {
    path: '/employee/orders',
    component: EmployeeOrders,
    meta: { requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// Route guard for admin pages
router.beforeEach((to, from, next) => {
  const isAdmin = localStorage.getItem('admin-auth') === 'true'

  if (to.meta.requiresAdmin && !isAdmin) {
    next('/admin')
  } else {
    next()
  }
})

export default router
