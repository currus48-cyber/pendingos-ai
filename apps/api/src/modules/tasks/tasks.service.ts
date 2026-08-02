import { ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Task } from '@prisma/client';
import { ITaskRepository, TASK_REPOSITORY } from './repositories/task.repository.interface';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(@Inject(TASK_REPOSITORY) private readonly repo: ITaskRepository) {}

  create(userId: string, dto: CreateTaskDto): Promise<Task> {
    return this.repo.create(userId, dto);
  }

  findAll(userId: string): Promise<Task[]> {
    return this.repo.findAllByUser(userId);
  }

  async findOne(userId: string, id: string): Promise<Task> {
    const task = await this.getOwned(userId, id);
    return task;
  }

  async update(userId: string, id: string, dto: UpdateTaskDto): Promise<Task> {
    await this.getOwned(userId, id);
    return this.repo.update(id, dto);
  }

  async remove(userId: string, id: string): Promise<Task> {
    await this.getOwned(userId, id);
    return this.repo.delete(id);
  }

  private async getOwned(userId: string, id: string): Promise<Task> {
    const task = await this.repo.findById(id);
    if (!task) throw new NotFoundException('Task not found');
    if (task.userId !== userId) throw new ForbiddenException('Access denied');
    return task;
  }
}
