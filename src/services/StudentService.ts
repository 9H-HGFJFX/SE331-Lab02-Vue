// src/services/StudentService.ts
import type { Student } from '../types/Student';

export default {
  /**
   * 获取学生列表（使用jsonplaceholder的/users接口，映射为学生数据）
   * @returns 格式化后的Student数组
   */
  async getStudents(): Promise<Student[]> {
    try {
      // 正确的公开测试接口（无404错误）
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      
      // 处理HTTP错误（如500、403等）
      if (!response.ok) {
        throw new Error(`请求失败：${response.status} ${response.statusText}`);
      }
      
      // 解析接口返回的用户数据
      const userList = await response.json();
      
      // 将用户数据映射为Student类型（适配字段并生成合理GPA）
      return userList.map((user: any) => ({
        id: user.id,
        name: user.name.split(' ')[0],          // 取名字第一部分（如"Leanne"）
        surname: user.name.split(' ').slice(1).join(' '), // 取姓氏部分（如"Graham"）
        gpa: Number((3.5 + Math.random() * 0.5).toFixed(2)) // 生成3.5-4.0的数字GPA
      }));
    } catch (error) {
      console.error('获取学生数据异常：', error);
      return []; // 失败时返回空数组，避免页面崩溃
    }
  }
};