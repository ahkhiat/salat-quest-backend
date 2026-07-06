import { ApiProperty } from '@nestjs/swagger'
import { IsEmail } from 'class-validator'
import StrongPasswordDecorator from '../../../../_utils/decorators/strong-password.decorator'

export class LoginDto {
  @ApiProperty({ example: 'test@email.com' })
  @IsEmail()
  email: string

  @StrongPasswordDecorator()
  password: string
}
