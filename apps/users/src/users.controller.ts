import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { CreateUserDto } from './dto/create-user.dto';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern({ cmd: 'users.findAll' })
  findAll() {
    return this.usersService.findAll();
  }

  @MessagePattern({ cmd: 'users.findOne' })
  findOne(@Payload() data: { id: number }) {
    return this.usersService.findOne(Number(data?.id));
  }

  @MessagePattern({ cmd: 'users.create' })
  create(@Payload() data: { name: string }) {
    const dto = plainToInstance(CreateUserDto, data);
    const errors = validateSync(dto, { whitelist: true, forbidNonWhitelisted: true });
    if (errors.length > 0) {
      return { statusCode: 400, message: 'Validation failed', errors };
    }
    return this.usersService.create(dto.name);
  }
}


