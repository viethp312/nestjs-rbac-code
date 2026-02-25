import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';

@Injectable()
export class ConfigService {
  constructor(private readonly cs: NestConfigService) {}

  get isProduction(): boolean {
    return this.environment === 'production';
  }

  get isDevelopment(): boolean {
    return this.environment === 'development';
  }

  get isTest(): boolean {
    return this.environment === 'test';
  }

  get port(): number {
    return this.cs.getOrThrow<number>('PORT');
  }

  get jwt() {
    return {
      accessSecret: this.cs.getOrThrow<string>('JWT_ACCESS_SECRET'),
    };
  }

  get database() {
    return {
      host: this.cs.getOrThrow<string>('DB_HOST'),
      port: this.cs.getOrThrow<number>('DB_PORT'),
      name: this.cs.getOrThrow<string>('DB_NAME'),
      username: this.cs.getOrThrow<string>('DB_USERNAME'),
      password: this.cs.getOrThrow<string>('DB_PASSWORD'),
      schema: this.cs.getOrThrow<string>('DB_SCHEMA'),
    };
  }

  private get environment(): string {
    return this.cs.getOrThrow<string>('NODE_ENV');
  }
}
