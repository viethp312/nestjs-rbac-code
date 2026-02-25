import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { AppPolicyHandler, CheckPolicies } from '@/libs/casl/casl.decorator';
import { Action } from '@/libs/casl/casl.factory';
import { CaslGuard } from '@/libs/casl/casl.guard';
import type { JwtPayload } from '@/libs/jwt/jwt.service';
import { CurrentUser } from '@/modules/auth/decorator/current-user.decorator';
import { AccessTokenGuard } from '@/modules/auth/guard/access-token.guard';

import { Post } from './post.entity';
import { PostService } from './post.service';
import { UpdatePostDto } from './dto/update-post.dto';

@Controller('posts')
@ApiTags('Posts')
@ApiBearerAuth()
@UseGuards(AccessTokenGuard, CaslGuard)
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Get()
  @ApiOperation({ summary: 'Get all posts' })
  @CheckPolicies(new AppPolicyHandler(Action.Read, Post))
  async getPosts() {
    return this.postService.getPosts();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a post by id' })
  @CheckPolicies(new AppPolicyHandler(Action.Read, Post))
  async getPostDetails(
    @Param('id') id: string,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.postService.getPostDetails(id, user);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a post by id' })
  @CheckPolicies(new AppPolicyHandler(Action.Update, Post))
  async updatePost(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
    @CurrentUser() user: JwtPayload,
  ) {
    return this.postService.updatePost(id, updatePostDto, user);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a post by id' })
  @CheckPolicies(new AppPolicyHandler(Action.Delete, Post))
  async deletePost(@Param('id') id: string, @CurrentUser() user: JwtPayload) {
    return this.postService.deletePost(id, user);
  }
}
