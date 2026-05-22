import { Router, Request, Response, NextFunction } from 'express';
import * as userService from '../services/userService';
import { AppError } from '../middlewares/errorHandler';
import { CreateUserBody, UpdateUserBody, ApiResponse, User } from '../types';

export const router = Router();

/** GET /api/users — 获取用户列表 */
router.get('/', (_req: Request, res: Response<ApiResponse<User[]>>) => {
  const users = userService.findAll();
  res.json({ code: 200, message: 'success', data: users });
});

/** GET /api/users/:id — 获取单个用户 */
router.get('/:id', (req: Request, res: Response<ApiResponse<User>>, next: NextFunction) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return next(new AppError(400, 'id must be a number'));
  }

  const user = userService.findById(id);
  if (!user) {
    return next(new AppError(404, 'user not found'));
  }

  res.json({ code: 200, message: 'success', data: user });
});

/** POST /api/users — 创建用户 */
router.post('/', (req: Request, res: Response<ApiResponse<User>>, next: NextFunction) => {
  const { name, email, age } = req.body as CreateUserBody;

  if (!name || !email || !age) {
    return next(new AppError(400, 'name, email and age are required'));
  }

  const user = userService.create({ name, email, age });
  res.status(201).json({ code: 201, message: 'created', data: user });
});

/** PUT /api/users/:id — 更新用户 */
router.put('/:id', (req: Request, res: Response<ApiResponse<User>>, next: NextFunction) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return next(new AppError(400, 'id must be a number'));
  }

  const body = req.body as UpdateUserBody;
  const user = userService.update(id, body);
  if (!user) {
    return next(new AppError(404, 'user not found'));
  }

  res.json({ code: 200, message: 'updated', data: user });
});

/** DELETE /api/users/:id — 删除用户 */
router.delete('/:id', (req: Request, res: Response<ApiResponse<null>>, next: NextFunction) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return next(new AppError(400, 'id must be a number'));
  }

  const removed = userService.remove(id);
  if (!removed) {
    return next(new AppError(404, 'user not found'));
  }

  res.json({ code: 200, message: 'deleted', data: null });
});
