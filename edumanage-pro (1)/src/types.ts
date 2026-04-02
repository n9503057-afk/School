export interface User {
  id: number;
  email: string;
  role: string;
}

export interface Student {
  id: number;
  name: string;
  roll_no: string;
  class: string;
  section: string;
  age: number;
  father_name: string;
  mother_name: string;
  guardian_name: string;
  address: string;
  contact: string;
}

export interface Result {
  id: number;
  student_id: number;
  subject: string;
  marks: number;
  grade: string;
}

export interface Fee {
  id: number;
  student_id: number;
  amount: number;
  status: string;
  date: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  type: 'blog' | 'photo' | 'video';
  media_url: string;
  created_at: string;
}
