import { ApiOperation } from '@nestjs/swagger'
import { UserRoleEnum } from 'src/users/_utils/user-role.enum'

export function ProtectedAutoRolesDecorator(...roles: UserRoleEnum[]) {
  return ApiOperation({
    summary: `Roles allowed: ${roles.length ? roles.join(', ') : 'ALL'}`,
  })
}
