import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';

import { Post, PostStatus } from './modules/post/post.entity';
import { Role, User } from './modules/user/user.entity';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  async seedData() {
    await this.postRepository.deleteAll();
    await this.userRepository.deleteAll();

    const password = await bcrypt.hash('password', 10);

    await this.userRepository.save([
      {
        id: '31adff09-0177-4141-b41b-0c80b334a3c7',
        email: 'admin@example.com',
        password,
        role: Role.Admin,
      },
      {
        id: '5dd487f5-087b-41ee-8822-0479f8c2e2fc',
        email: 'manager@example.com',
        password,
        role: Role.Manager,
      },
      {
        id: '2435ddfc-0f17-451e-a4af-7854ebd1ac9f',
        email: 'user1@example.com',
        password,
        role: Role.User,
      },
      {
        id: '9cec331b-39dc-4545-84b6-8714d5da71d2',
        email: 'user2@example.com',
        password,
        role: Role.User,
      },
    ]);

    await this.postRepository.save([
      // user1's post
      {
        id: '5f6bdcad-f732-4036-b050-9134ddd112d2',
        title: 'User1 Post 1',
        content: 'User1 Post 1 content',
        status: PostStatus.Published,
        user: { id: '2435ddfc-0f17-451e-a4af-7854ebd1ac9f' },
      },
      {
        id: '184b0a80-a172-4bc7-b04a-0a1831915c48',
        title: 'User1 Post 2',
        content: 'User1 Post 2 content',
        status: PostStatus.Draft,
        user: { id: '2435ddfc-0f17-451e-a4af-7854ebd1ac9f' },
      },
      {
        id: 'c3c93d14-5dfb-4eb6-b871-b6686eadba89',
        title: 'User1 Post 3',
        content: 'User1 Post 3 content',
        status: PostStatus.Archived,
        user: { id: '2435ddfc-0f17-451e-a4af-7854ebd1ac9f' },
      },
      {
        id: '37fdb4f3-f046-4034-a1b7-ac95ea42f6ed',
        title: 'User1 Deleted Post',
        content: 'User1 Deleted Post content',
        status: PostStatus.Published,
        deletedAt: new Date().toISOString(),
        user: { id: '2435ddfc-0f17-451e-a4af-7854ebd1ac9f' },
      },
      // user2's post
      {
        id: 'd03aec41-f651-4fee-92d6-748bd115f66f',
        title: 'User2 Post 1',
        content: 'User2 Post 1 content',
        status: PostStatus.Published,
        user: { id: '9cec331b-39dc-4545-84b6-8714d5da71d2' },
      },
      {
        id: 'a5f6a6e6-b04d-4ac6-a3a4-4527ea876bba',
        title: 'User2 Post 2',
        content: 'User2 Post 2 content',
        status: PostStatus.Draft,
        user: { id: '9cec331b-39dc-4545-84b6-8714d5da71d2' },
      },
      {
        id: '405512d4-c0f0-411c-b558-2274ad57931a',
        title: 'User2 Post 3',
        content: 'User2 Post 3 content',
        status: PostStatus.Archived,
        user: { id: '9cec331b-39dc-4545-84b6-8714d5da71d2' },
      },
      {
        id: 'ed5ac87e-2c16-4b64-8c8c-fc714dc2e3e2',
        title: 'User2 Deleted Post',
        content: 'User2 Deleted Post content',
        status: PostStatus.Published,
        deletedAt: new Date().toISOString(),
        user: { id: '9cec331b-39dc-4545-84b6-8714d5da71d2' },
      },
    ]);
  }
}
