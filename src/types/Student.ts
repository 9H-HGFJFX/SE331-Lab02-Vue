// 假设接口返回“姓名（name）、姓氏（surname）、GPA（gpa）”字段，可根据实际调整
export interface Student {
  id: number; // 唯一标识，用于v-for的key
  name: string;
  surname: string;
  gpa: number;
}