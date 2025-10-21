import { createRouter, createWebHistory } from 'vue-router'
import EventListView from '../views/EventListView.vue' // 导入重命名后的首页组件
import AboutView from '../views/AboutView.vue' // 直接导入About组件（非懒加载）
import StudentListView from '../views/StudentListView.vue';
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'event-list-view', // 更新路由名称
      component: EventListView // 关联事件列表组件
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView // 直接使用导入的组件
    },
    {
      path: '/students', // 学生页面路径
      name: 'students',
      component: StudentListView
    }
  ]
})

export default router