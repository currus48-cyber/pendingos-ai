import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UserRepository } from './repositories/user.repository';
import { USER_REPOSITORY } from './repositories/user.repository.interface';

@Module({
  controllers: [UsersController],
  providers: [UsersService, { provide: USER_REPOSITORY, useClass: UserRepository }],
  exports: [UsersService],
})
export class UsersModule {}
