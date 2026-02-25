import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { JwtAccessKey } from '../strategy/jwt-access.strategy';

@Injectable()
export class AccessTokenGuard extends AuthGuard(JwtAccessKey) {}
