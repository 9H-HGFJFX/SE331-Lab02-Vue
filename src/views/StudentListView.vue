<template>
  <div class="student-list-container">
    <h1 class="page-title">Student Information</h1>
    
    <!-- 加载中状态 -->
    <div class="loading" v-if="isLoading">
      <p>Loading student data...</p>
    </div>
    
    <!-- 数据加载完成后渲染 -->
    <div v-else>
      <!-- 无数据（解析失败或请求失败） -->
      <div class="no-data" v-if="students.length === 0">
        <p>No student data available (check console for errors).</p>
      </div>
      
      <!-- 有数据时渲染卡片列表 -->
      <div class="student-cards" v-else>
        <StudentCard 
          v-for="student in students" 
          :key="student.id" 
          :student="student" 
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import StudentCard from '../components/StudentCard.vue';
import type { Student } from '../types/Student';
import StudentService from '../services/StudentService';
import { ref, onMounted } from 'vue';

const students = ref<Student[]>([]);
const isLoading = ref<boolean>(true); // 加载状态标识

onMounted(async () => {
  isLoading.value = true;
  // 调用服务获取学生数据
  const data = await StudentService.getStudents();
  // 假设接口返回数组，直接赋值（若格式不同，可在此处调整）
  students.value = data as Student[];
  isLoading.value = false;
});
</script>

<style scoped>
.student-list-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
.page-title {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}
.loading, .no-data {
  text-align: center;
  color: #666;
  padding: 40px 0;
}
.student-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
}
</style>