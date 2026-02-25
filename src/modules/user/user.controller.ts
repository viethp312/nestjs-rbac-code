import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { AppPolicyHandler, CheckPolicies } from '@/libs/casl/casl.decorator';
import { Action } from '@/libs/casl/casl.factory';
import { CaslGuard } from '@/libs/casl/casl.guard';
import { AccessTokenGuard } from '@/modules/auth/guard/access-token.guard';

import { CreateUserDto } from './dto/create-user. dto';
import { User } from './user.entity';
import { UserService } from './user.service';

@Controller('users')
@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(AccessTokenGuard, CaslGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @CheckPolicies(new AppPolicyHandler(Action.Read, User))
  async getUsers() {
    return this.userService.getUsers();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user by id' })
  @CheckPolicies(new AppPolicyHandler(Action.Read, User))
  async getUserById(@Param('id') id: string) {
    return this.userService.getUserById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @CheckPolicies(new AppPolicyHandler(Action.Create, User))
  async createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }
}
