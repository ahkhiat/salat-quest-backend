import { ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { useContainer } from 'class-validator'
import { EnvironmentVariables } from './_utils/config/env.config'
import SwaggerCustomOptionsConfig from './_utils/config/swagger-custom-options.config'
import ValidationPipeOptionsConfig from './_utils/config/validation-pipe-options.config'
import { DebugInterceptor } from './_utils/debug-interceptor'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  })
  useContainer(app.select(AppModule), { fallbackOnErrors: true })

  app.setGlobalPrefix('api/v1').useGlobalPipes(new ValidationPipe(ValidationPipeOptionsConfig)).enableCors()

  app.useGlobalInterceptors(new DebugInterceptor())

  const config = new DocumentBuilder()
    .setTitle('Salat Quest API')
    .setDescription('Routes description of the Salat Quest API')
    .setVersion('1.0')
    .addBearerAuth()
    .build()

  process.on('uncaughtException', (err) => {
    console.log('\n💥 UNCUGHT EXCEPTION 💥')
    console.log(err)
    console.log(err?.stack)
  })

  process.on('unhandledRejection', (reason) => {
    console.log('\n💥 UNHANDLED REJECTION 💥')
    console.log(reason)
  })

  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api/doc', app, document, SwaggerCustomOptionsConfig)

  const configService = app.get(ConfigService<EnvironmentVariables, true>)
  return app.listen(configService.get('PORT'), '0.0.0.0')
}

void bootstrap()
