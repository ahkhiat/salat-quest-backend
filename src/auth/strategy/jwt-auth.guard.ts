import { ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { AuthGuard } from '@nestjs/passport'
import { UserDocument } from '../../users/_utils/schemas/users.schema'
import { UserRoleEnum } from '../../users/_utils/user-role.enum'

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super()
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const can = await super.canActivate(context)
    if (!can) return false
    const roles = this.reflector.getAllAndOverride<UserRoleEnum[]>('roles', [context.getHandler(), context.getClass()])
    if (!roles?.length) return true
    const request = context.switchToHttp().getRequest()
    const user: UserDocument = request.user
    return roles.includes(user.role)
  }

  handleRequest(err: any, user: any, info: any) {
    if (info?.message === 'jwt expired') {
      throw new ForbiddenException('TOKEN_EXPIRED')
    }
    if (err || !user) {
      throw err || new UnauthorizedException()
    }
    return user
  }
}
