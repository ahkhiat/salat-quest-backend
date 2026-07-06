import { exit } from 'node:process'
import { Logger } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { IsBoolean, IsNumber, IsString, validateSync } from 'class-validator'
import { Optional } from 'class-validator-extended'

export class EnvironmentVariables {
  @IsNumber()
  PORT: number = 3000

  @IsString()
  FRONT_URL: string = 'http://localhost:3000'

  @IsString()
  JWT_SECRET: string

  @IsString()
  JWT_EXPIRATION: string = '7d'

  @IsString()
  MONGODB_URL!: string

  @IsString()
  MONGODB_DBNAME: string = 'tournaflow'

  @IsString()
  @Optional()
  SMTP_HOST?: string

  @IsString()
  @Optional()
  SMTP_FROM?: string

  @IsNumber()
  @Optional()
  SMTP_PORT?: number

  @IsString()
  @Optional()
  SMTP_USER?: string

  @IsString()
  @Optional()
  SMTP_PASSWORD?: string

  @IsBoolean()
  SMTP_PREVIEW: boolean = false
}

export function validateEnv(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, { enableImplicitConversion: true })
  const errors = validateSync(validatedConfig, { skipMissingProperties: false })

  if (errors.length) {
    new Logger(validateEnv.name).error(errors.toString())
    exit()
  }
  return validatedConfig
}
