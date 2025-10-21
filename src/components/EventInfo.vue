<script setup lang="ts">
import type { Event } from '../types'

// 接收事件数据
const props = defineProps<{
  event: Event
}>()
</script>

<template>
  <div class="event-info">
    <p>
      <span>category：{{ props.event.category }}</span> | 
      <span>organizer：{{ props.event.organizer }}</span>
    </p>
  </div>
</template>

<style scoped>
.event-info {
  width: 100%;
  margin-bottom: 8px;
}

.event-info p {
  text-align: right;
  font-size: 14px;
  margin: 5px 0;
  color: #555;
}

.event-info span {
  margin-left: 10px;
}
</style>