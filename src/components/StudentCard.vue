<template>
  <div class="student-card">
    <h3 class="student-name">{{ student.name }} {{ student.surname }}</h3>
    <p class="student-gpa">GPA: <span>{{ student.gpa.toFixed(2) }}</span></p>
  </div>
</template>

<script setup lang="ts">
import type { Student } from '../types/Student';

// 接收父组件传递的单个学生数据
defineProps<{
  student: Student;
}>();
</script>

<style scoped>
.student-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  margin: 10px 0;
  width: 280px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}
.student-name {
  margin: 0 0 8px;
  color: #333;
  font-size: 18px;
}
.student-gpa {
  margin: 0;
  color: #666;
  font-size: 16px;
}
.student-gpa span {
  color: #2196F3;
  font-weight: 500;
}
</style>