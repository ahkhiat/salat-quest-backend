import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString } from 'class-validator'
import { IsUnique } from 'src/_utils/decorators/unique-exists.decorator'
import { User } from 'src/users/_utils/schemas/users.schema'
import StrongPasswordDecorator from '../../../../_utils/decorators/strong-password.decorator'

export class CreateUserDto {
  @ApiProperty({ example: 'test@email.com' })
  @IsEmail()
  @IsUnique(User, { excludeDeleted: false })
  email: string

  @ApiProperty({ example: 'Azerty123456?' })
  @StrongPasswordDecorator()
  password: string

  @ApiProperty()
  @IsString()
  firstname: string
}
