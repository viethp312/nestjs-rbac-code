import { Module } from '@nestjs/common';

import { JwtModule } from '@/libs/jwt/jwt.module';
import { UserModule } from '@/modules/user/user.module';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtAccessStrategy } from './strategy/jwt-access.strategy';

@Module({
  imports: [UserModule, JwtModule],
  controllers: [AuthController],
  providers: [JwtAccessStrategy, AuthService],
})
export class AuthModule {}
