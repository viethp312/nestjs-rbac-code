import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ConfigService } from '@/libs/config/config.service';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: (cs: ConfigService) => ({
        type: 'postgres',
        host: cs.database.host,
        port: cs.database.port,
        database: cs.database.name,
        username: cs.database.username,
        password: cs.database.password,
        schema: cs.database.schema,
        autoLoadEntities: true,
        migrationsTableName: `migrations`,
        entities: [__dirname + '/../../**/*.entity{.ts,.js}'],
        migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
        migrationsRun: true,
        synchronize: cs.isDevelopment,
        logging: cs.isDevelopment,
        cli: {
          entitiesDir: 'src',
          migrationsDir: 'src/database/migrations',
          subscribersDir: 'subscriber',
        },
      }),
      inject: [ConfigService],
    }),
  ],
})
export class DatabaseModule {}
