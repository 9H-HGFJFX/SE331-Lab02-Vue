<script setup lang="ts">
import type { Event } from '../types'

// 接收事件数据
const props = defineProps<{
  event: Event
}>()
</script>

<template>
  <div class="event-class" v-if="props.event">
    <div class="event-card">
      <h2>{{ props.event.title }}</h2>
      <span>@{{ props.event.time }} on {{ props.event.date }}</span>
      <p>地点：{{ props.event.location }}</p>
    </div>
  </div>
</template>

<style scoped>
.event-card {
  padding: 20px;
  width: 250px;
  cursor: pointer;
  border: 1px solid #39495c;
  margin-bottom: 18px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.event-card:hover {
  transform: scale(1.01);
  box-shadow: 0 3px 12px 0 rgba(0, 0, 0, 0.2);
}
</style>