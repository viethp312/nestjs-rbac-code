import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy, StrategyOptionsWithRequest } from 'passport-jwt';

import { ConfigService } from '@/libs/config/config.service';
import { JwtPayload } from '@/libs/jwt/jwt.service';
import { UserService } from '@/modules/user/user.service';

export const JwtAccessKey = 'jwt-access';

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(
  Strategy,
  JwtAccessKey,
) {
  constructor(
    private readonly configService: ConfigService,
    @Inject(UserService)
    private readonly userService: UserService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.jwt.accessSecret,
      passReqToCallback: true,
    } as StrategyOptionsWithRequest);
  }

  async validate(_req: Request, payload: JwtPayload) {
    const user = await this.userService.getUserById(payload.sub);
    if (!user) {
      throw new UnauthorizedException();
    }
    return payload;
  }
}
