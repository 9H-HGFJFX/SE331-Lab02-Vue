import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
// import './assets/main.css'
import router from './router'  // 导入路由配置

createApp(App)
  .use(router)  // 关键：注册路由
  .mount('#app')
