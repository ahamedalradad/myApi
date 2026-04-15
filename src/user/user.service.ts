import { UpdateUserDTO } from './dto/update-user.dto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDTO } from './dto/create-user.dto';
import { SUCCES, FAIL, ERROR } from 'src/utils/jsend.util';
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly user: Repository<User>,
  ) {}
  async findall() {
    let users = await this.user.find();
    return {
      status: SUCCES,
      data: [...users],
    };
  }
  async findOneById(id: string) {
    const user = await this.user.findOne({ where: { id } });
    if (!user) {
      return {
        status: FAIL,
        data: [
          {
            message: new NotFoundException({
              message: 'id is not found for any user',
              message2: 'try another id can be valid',
            }),
          },
        ],
      };
    }
    return {
      status: SUCCES,
      data: [user],
    };
  }
  async finByUserName(userName: string) {
    const users = await this.user.find({ where: { userName } });
    if (!users) {
      return {
        status: FAIL,
        data: [
          {
            message: new NotFoundException({
              message: 'userName is not found for any user',
              message2: 'try another userName can be valid',
            }),
          },
        ],
      };
    }
    return {
      status: SUCCES,
      data: [...users],
    };
  }
  async createUser(createUser: CreateUserDTO) {
    const newUser = this.user.create(createUser);
    return {
      status: SUCCES,
      data: [await this.user.save(newUser)],
    };
  }
  async updateUser(id: string, updateUser: UpdateUserDTO) {
    const user = await this.user.findOne({ where: { id } });
    if (!user) {
      return {
        status: FAIL,
        data: [
          {
            message: new NotFoundException({
              message: 'id is not found for any user',
              message2: 'try another id can be valid',
            }),
          },
        ],
      };
    }
    return {
      status: SUCCES,
      data: [await this.user.save({ ...user, ...updateUser })],
    };
  }
  async removeUser(id: string) {
    try {
      await this.user.delete(id);
      return {
        staus: SUCCES,
        data: [
          {
            message: 'the user was deleted',
          },
        ],
      };
    } catch {
      return {
        status: FAIL,
        data: [
          {
            message: new NotFoundException({
              message: 'id is not found for any user',
              message2: 'try another id can be valid',
            })
          }
        ],
      };
    }
  }
}
