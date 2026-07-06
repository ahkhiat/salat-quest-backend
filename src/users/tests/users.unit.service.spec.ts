import { UsersService } from '../users.service'

describe('UsersService', () => {
  let service: UsersService

  const usersRepository = {
    createUser: jest.fn(),
    deleteUser: jest.fn(),
  }

  const usersMapper = {
    toGetUserDto: jest.fn(),
  }

  beforeEach(() => {
    service = new UsersService(usersRepository as any, usersMapper as any)
  })

  it('should map created user', async () => {
    const dto = { email: 'test@test.com' }

    usersRepository.createUser.mockResolvedValue({ id: '1' })
    usersMapper.toGetUserDto.mockReturnValue({ email: 'test@test.com' })

    const result = await service.createUser(dto as any)

    expect(usersRepository.createUser).toHaveBeenCalled()
    expect(usersMapper.toGetUserDto).toHaveBeenCalled()
    expect(result.email).toBe('test@test.com')
  })
})
