import { Injectable } from '@nestjs/common'
import { Types } from 'mongoose'
import { CreateUserDto } from './_utils/dto/request/create-user.dto'
import { UserDocument } from './_utils/schemas/users.schema'
import { UserRoleEnum } from './_utils/user-role.enum'
import { UsersMapper } from './users.mapper'
import { UsersRepository } from './users.repository'

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly usersMapper: UsersMapper,
  ) {}

  createUser = (createUserDto: CreateUserDto) =>
    this.usersRepository.createUser(createUserDto).then(this.usersMapper.toGetUserDto)

  getUser(user: UserDocument) {
    return this.usersMapper.toGetUserDto(user)
  }

  deleteUser = (user: UserDocument) => this.usersRepository.deleteUser(user)
}
