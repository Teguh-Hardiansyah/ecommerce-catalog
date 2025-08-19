import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/pages/HomePage.vue'
import Login from '../components/pages/LoginPage.vue'
import ProductPage from '../components/pages/ProductPage.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: Login },
  { path: '/products', name: 'Products', component: ProductPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
