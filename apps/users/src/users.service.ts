import { Injectable } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [{ id: 1, name: 'Jaime' }];
  private sequenceCounter = 2;

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User | null {
    return this.users.find((u) => u.id === id) ?? null;
  }

  create(name: string): User {
    const user: User = { id: this.sequenceCounter++, name };
    this.users.push(user);
    return user;
  }
}


