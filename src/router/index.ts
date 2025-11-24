import { createRouter, createWebHistory } from 'vue-router'
import Ecommerce from '../views/Ecommerce.vue'

const router = createRouter({
  history: createWebHistory('/'),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { left: 0, top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'Dashboard',
      component: Ecommerce,
      meta: {
        title: 'RSKWorld Dashboard',
      },
    },
  ],
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title?.toString() || 'RSKWorld'
  next()
})

export default router
