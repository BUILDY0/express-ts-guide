import { Request, Response, NextFunction } from 'express';

/** 自定义业务错误 */
export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/** 全局错误处理中间件 */
export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ code: err.statusCode, message: err.message, data: null });
    return;
  }

  console.error('[error]', err.message);
  res.status(500).json({ code: 500, message: 'Internal Server Error', data: null });
}
