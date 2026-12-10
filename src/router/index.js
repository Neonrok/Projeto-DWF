import Achivementview from '@/view/achivementView.vue'
import HomeView from '@/view/homeView.vue'
import MarketView from '@/view/marketView.vue'
import ProfileFormView from '@/view/profileFormView.vue'
import ProfileView from '@/view/profileView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { name: 'Home', component: HomeView, path: '/', alias: '/home' },
    { name: 'profile', component: ProfileView, path: '/profile' },
    { name: 'market', component: MarketView, path: '/market' },
    { name: 'profileForm', component: ProfileFormView, path: '/userProfile' },
    { name: 'conquistas', component: Achivementview, path: '/achivements' },
    { path: '/:pathMatch(.*)*', redirect: { name: 'Home' } },
  ],
})

export default router
