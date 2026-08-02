import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { TaskRepository } from './repositories/task.repository';
import { TASK_REPOSITORY } from './repositories/task.repository.interface';

@Module({
  controllers: [TasksController],
  providers: [TasksService, { provide: TASK_REPOSITORY, useClass: TaskRepository }],
})
export class TasksModule {}
