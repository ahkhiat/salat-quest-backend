import { applyDecorators } from '@nestjs/common'
import { plainToInstance, Transform } from 'class-transformer'

export const TranformData = <T extends object>(Class: new () => T) =>
  applyDecorators(
    Transform(({ value }) => plainToInstance<T, unknown>(Class, typeof value === 'string' ? JSON.parse(value) : value)),
  )
