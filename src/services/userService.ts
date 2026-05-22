import { User } from '../types';

/** 模拟用户数据（实际项目中应使用数据库） */
let users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com', age: 25 },
  { id: 2, name: 'Bob', email: 'bob@example.com', age: 30 },
];

let nextId = 3;

/** 获取所有用户 */
export function findAll(): User[] {
  return users;
}

/** 根据 ID 获取用户 */
export function findById(id: number): User | undefined {
  return users.find((u) => u.id === id);
}

/** 创建用户 */
export function create(data: Omit<User, 'id'>): User {
  const user: User = { id: nextId++, ...data };
  users.push(user);
  return user;
}

/** 更新用户 */
export function update(id: number, data: Partial<Omit<User, 'id'>>): User | null {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return null;
  users[index] = { ...users[index], ...data };
  return users[index];
}

/** 删除用户 */
export function remove(id: number): boolean {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
}
