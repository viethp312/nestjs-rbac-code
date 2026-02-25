import { Injectable } from '@nestjs/common';
import { JwtSignOptions, JwtService as NestJwtService } from '@nestjs/jwt';

import { ConfigService } from '@/libs/config/config.service';
import { Role } from '@/modules/user/user.entity';

export interface JwtPayload {
  sub: string;
  role: Role;
  exp?: number;
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

@Injectable()
export class JwtService {
  constructor(
    private readonly jwtService: NestJwtService,
    private readonly cs: ConfigService,
  ) {}

  signAccessToken(payload: JwtPayload) {
    return this.signToken(payload, {
      expiresIn: ONE_DAY_MS,
      secret: this.cs.jwt.accessSecret,
    });
  }

  signToken(payload: JwtPayload, options: JwtSignOptions) {
    return this.jwtService.signAsync(payload, options);
  }

  decode(token: string): JwtPayload {
    return this.jwtService.decode<JwtPayload>(token);
  }

  verifyToken(token: string): Promise<JwtPayload> {
    return this.jwtService.verifyAsync<JwtPayload>(token, {
      secret: this.cs.jwt.accessSecret,
    });
  }
}
