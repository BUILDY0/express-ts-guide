/** 用户数据类型定义 */
export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

/** 创建用户的请求体 */
export interface CreateUserBody {
  name: string;
  email: string;
  age: number;
}

/** 更新用户的请求体（所有字段可选） */
export type UpdateUserBody = Partial<CreateUserBody>;

/** 统一 API 响应格式 */
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}
