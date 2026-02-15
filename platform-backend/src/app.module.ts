import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Child } from './children/child.entity.js';
import { Adopter } from './adopters/adopter.entity.js';
import { AdoptionRequest } from './adoption-requests/adoption-request.entity.js';
import { ChildrenModule } from './children/children.module.js';
import { AdoptersModule } from './adopters/adopters.module.js';
import { AdoptionRequestsModule } from './adoption-requests/adoption-requests.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        url: 'postgresql://postgres.ysogdwkpwibgtleuohgw:XbJOwVxR75mq1Gyh@aws-1-eu-west-1.pooler.supabase.com:5432/postgres',
        entities: [Child, Adopter, AdoptionRequest],
        synchronize: true,
        ssl: {
          rejectUnauthorized: false,
        },
      }),
    }),
    ChildrenModule,
    AdoptersModule,
    AdoptionRequestsModule,
  ],
})
export class AppModule {}
