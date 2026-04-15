import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ValidationPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDTO } from './dto/create-user.dto';
import { UpdateUserDTO } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get('/findAll')
  findall() {
    return this.userService.findall();
  }

  @Get('/searchID/:id')
  findUserById(@Param('id') id: string) {
    return this.userService.findOneById(id);
  }
  @Get('/searchUSERNAME/:userName')
  findByUserName(@Param('userName') userName: string) {
    return this.userService.finByUserName(userName);
  }
  @Post('/create')
  Createuser(
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    createUser: CreateUserDTO,
  ) {
    return this.userService.createUser(createUser);
  }
  @Patch('/update/:id')
  updateUser(@Param('id') id: string, @Body() updateUser: UpdateUserDTO) {
    return this.userService.updateUser(id, updateUser);
  }
  @Delete('/delete/:id')
  removeUser(@Param('id') id: string) {
    return this.userService.removeUser(id);
  }
}
