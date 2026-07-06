import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { EnvironmentVariables, validateEnv } from './_utils/config/env.config'
import { AppController } from './app.controller'
import { AuthModule } from './auth/auth.module'
import { ClubJoinRequestsModule } from './club-join-request/club-join-request.module'
import { ClubsModule } from './clubs/clubs.module'
import { HealthController } from './health.controller'
import { TournamentsModule } from './tournaments/tournaments.module'
import { UsersModule } from './users/users.module'

@Module({
  imports: [
    ConfigModule.forRoot({ validate: validateEnv, isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService<EnvironmentVariables, true>) => ({
        uri: `${configService.get('MONGODB_URL')}/${configService.get('MONGODB_DBNAME')}`,
      }),
    }),
    AuthModule,
    UsersModule,
  ],
  controllers: [AppController, HealthController],
  providers: [],
})
export class AppModule {}
