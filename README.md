# Express + TypeScript 新手指引 Demo

一个帮助新手快速上手 **Express + TypeScript** 后端开发的教学项目。

## 项目结构

```
src/
├── app.ts                  # 应用入口，中间件注册、路由挂载、服务启动
├── types/
│   └── index.ts            # TS 类型定义（User、ApiResponse 等）
├── routes/
│   └── user.ts             # 用户路由（CRUD 接口）
├── services/
│   └── userService.ts      # 用户业务逻辑（数据操作）
└── middlewares/
    ├── errorHandler.ts      # 全局错误处理 + AppError 自定义错误类
    └── logger.ts            # 请求日志中间件
```

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 开发模式（热重载）
npm run dev

# 3. 编译 TS → JS
npm run build

# 4. 生产模式运行
npm start
```

服务启动后访问 http://localhost:3000

## 依赖说明

| 依赖 | 用途 |
|------|------|
| `express` | Web 框架 |
| `cors` | 跨域中间件 |
| `@types/express` | Express 类型定义 |
| `@types/cors` | cors 类型定义 |
| `typescript` | TypeScript 编译器 |
| `ts-node-dev` | 开发热重载工具 |

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/` | 欢迎页 |
| GET | `/api/users` | 获取用户列表 |
| GET | `/api/users/:id` | 获取单个用户 |
| POST | `/api/users` | 创建用户 |
| PUT | `/api/users/:id` | 更新用户 |
| DELETE | `/api/users/:id` | 删除用户 |

### 请求示例

```bash
# 获取用户列表
curl http://localhost:3000/api/users

# 创建用户
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Tom","email":"tom@example.com","age":28}'

# 更新用户
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"age":26}'

# 删除用户
curl -X DELETE http://localhost:3000/api/users/1
```

### 响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": { ... }
}
```

## 核心知识点

### 1. TypeScript 类型定义

在 `src/types/index.ts` 中集中管理类型，路由和服务层通过 import 引用：

```ts
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}
```

### 2. 分层架构

``请求 → 中间件 → 路由 → Service → 响应``

- **routes/** — 接收请求、参数校验、返回响应
- **services/** — 业务逻辑、数据操作
- **middlewares/** — 通用处理（日志、错误处理等）

### 3. 错误处理

使用自定义 `AppError` 类抛出业务错误，由全局错误处理中间件统一捕获：

```ts
throw new AppError(404, 'user not found');
```

### 4. 开发热重载

使用 `ts-node-dev` 实现修改代码后自动重启服务，无需手动重启。

## 下一步学习

- [ ] 接入数据库（如 TypeORM + MySQL / Prisma + SQLite）
- [ ] 添加请求参数校验（如 zod / class-validator）
- [ ] 添加 JWT 认证中间件
- [ ] 添加单元测试（如 Jest + Supertest）
- [ ] 使用 Docker 容器化部署
