import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Admin from '../views/Admin.vue'
import NewsManage from '../views/NewsManage.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { 
    path: '/admin', component: Admin,
    children: [
      { path: 'news', component: NewsManage }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(), // 改这里
  routes
})

router.beforeEach((to, from, next) => {
  const isLogin = sessionStorage.getItem("token")
  if (to.path === "/admin" && !isLogin) {
    next("/login")
  } else {
    next()
  }
})

export default router
