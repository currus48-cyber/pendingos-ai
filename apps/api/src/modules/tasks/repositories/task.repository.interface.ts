import { Task } from '@prisma/client';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

export const TASK_REPOSITORY = Symbol('TASK_REPOSITORY');

export interface ITaskRepository {
  create(userId: string, data: CreateTaskDto): Promise<Task>;
  findAllByUser(userId: string): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  update(id: string, data: UpdateTaskDto): Promise<Task>;
  delete(id: string): Promise<Task>;
}
