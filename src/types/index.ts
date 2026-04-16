export interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "teacher" | "student";
  token?: string;
}

export interface TrialRequest {
  name: string;
  email: string;
  phone: string;
  student_type: "child" | "adult";
  course_interest: string;
  teacher_gender_pref: "male" | "female" | "no_preference";
  preferred_time_slots: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}