import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { router as userRouter } from './routes/user';
import { requestLogger } from './middlewares/logger';
import { errorHandler } from './middlewares/errorHandler';

// 创建 Express 应用实例
const app: Express = express();
// 定义服务端口号，优先使用环境变量中的值，默认为 3000
const PORT = Number(process.env.PORT) || 3000;

// ========== 中间件 ==========
// 启用跨域资源共享
app.use(cors());
// 解析 JSON 格式的请求体
app.use(express.json());
// 解析 URL 编码的请求体（支持嵌套对象）
app.use(express.urlencoded({ extended: true }));
// 记录请求日志
app.use(requestLogger);

// ========== 路由 ==========
// 根路径路由，返回欢迎信息和 API 文档入口
app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'Welcome to Express + TypeScript 🚀', docs: '/api/users' });
});

// 挂载用户相关路由，基础路径为 /api/users
app.use('/api/users', userRouter);

// ========== 404 处理 ==========
// 捕获所有未匹配的路由，返回 404 Not Found
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not Found' });
});

// ========== 全局错误处理 ==========
// 统一处理应用中抛出的错误
app.use(errorHandler);

// ========== 启动服务 ==========
// 监听指定端口，启动 HTTP 服务
app.listen(PORT, () => {
  console.log(`[server] running at http://localhost:${PORT}`);
});

// 导出 app 实例，供外部（如测试文件）使用
export default app;
