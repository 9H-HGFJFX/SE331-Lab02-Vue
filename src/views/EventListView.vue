<script setup lang="ts">
import EventCard from '../components/EventCard.vue'
import EventInfo from '../components/EventInfo.vue'
import type { Event } from '../types'
import { ref, onMounted } from 'vue'

const events = ref<Event[]>([])

onMounted(() => {
  // 替换为你的 Mock 服务器地址（示例：https://my-json-server.typicode.com/用户名/仓库名/events）
  const mockUrl = 'https://my-json-server.typicode.com/9H-HGFJFX/event-mock-server/events'

  // 使用 fetch API 替代 Axios，无需安装依赖，避免权限问题
  fetch(mockUrl)
    .then((response) => {
      // 检查请求是否成功（HTTP 状态码 200-299）
      if (!response.ok) {
        throw new Error(`请求失败，状态码：${response.status}`)
      }
      return response.json() // 解析 JSON 数据
    })
    .then((data) => {
      events.value = data // 将数据赋值给 events 响应式变量
      console.log('数据加载成功：', data) // 控制台输出数据，用于验证
    })
    .catch((error) => {
      console.error('数据加载失败：', error.message) // 捕获并打印错误
    })
})
</script>

<template>
  <h1>Events For Good</h1>
  <div class="events">
    <!-- 当 events 有数据时，渲染所有事件卡片 -->
    <EventCard 
      v-for="event in events" 
      :key="event.id" 
      :event="event" 
      v-if="events.length > 0"
    />
    <!-- 数据未加载时显示提示 -->
    <p v-else>加载事件中...</p>

    <!-- 显示事件信息（如分类、组织者等） -->
    <div class="info-container" v-if="events.length > 0">
      <EventInfo 
        v-for="event in events" 
        :key="`info-${event.id}`"  
        :event="event" 
      />
    </div>
  </div>
</template>

<style scoped>
.events {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px; /* 补全 padding 值，例如 20px */
}

.info-container {
  margin-top: 30px;
  width: 250px;
}
</style>