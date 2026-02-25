import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ConfigModule } from '@/libs/config/config.module';
import { DatabaseModule } from '@/libs/database/database.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CaslModule } from './libs/casl/casl.module';
import { AuthModule } from './modules/auth/auth.module';
import { Post } from './modules/post/post.entity';
import { PostModule } from './modules/post/post.module';
import { User } from './modules/user/user.entity';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Post]),
    ConfigModule,
    DatabaseModule,
    CaslModule,
    AuthModule,
    UserModule,
    PostModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
