import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@Inject('USERS_SERVICE') private readonly client: ClientProxy) {}

  findAll() {
    return this.client.send({ cmd: 'users.findAll' }, {});
  }

  findOne(id: number) {
    return this.client.send({ cmd: 'users.findOne' }, { id });
  }

  create(dto: CreateUserDto) {
    return this.client.send({ cmd: 'users.create' }, dto);
  }
}


