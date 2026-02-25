import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Action, CaslAbilityFactory } from '@/libs/casl/casl.factory';

import { Post } from './post.entity';
import { JwtPayload } from '@/libs/jwt/jwt.service';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,

    private readonly caslAbilityFactory: CaslAbilityFactory,
  ) {}

  async getPosts() {
    return this.postRepository.find();
  }

  async getPostDetails(id: string, user: JwtPayload) {
    const post = await this.postRepository.findOne({
      where: { id },
    });

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    const ability = this.caslAbilityFactory.createForUser(user);
    if (!ability.can(Action.Read, post)) {
      throw new ForbiddenException('You are not allowed to read this post');
    }

    return post;
  }

  async updatePost(id: string, updatePostDto: UpdatePostDto, user: JwtPayload) {
    const post = await this.postRepository.findOne({
      where: { id },
    });

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    const ability = this.caslAbilityFactory.createForUser(user);
    if (!ability.can(Action.Update, post)) {
      throw new ForbiddenException('You are not allowed to update this post');
    }

    Object.assign(post, updatePostDto);
    return this.postRepository.save(post);
  }

  async deletePost(id: string, user: JwtPayload) {
    const post = await this.postRepository.findOne({
      where: { id },
    });

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    const ability = this.caslAbilityFactory.createForUser(user);
    if (!ability.can(Action.Delete, post)) {
      throw new ForbiddenException('You are not allowed to delete this post');
    }

    await this.postRepository.softDelete(id);
    return { message: 'Post deleted successfully' };
  }
}
