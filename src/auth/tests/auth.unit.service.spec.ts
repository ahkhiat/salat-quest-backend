import { AuthService } from '../auth.service'

describe('AuthService', () => {
  let service: AuthService

  const usersRepository = {
    findOneByEmailOrThrow: jest.fn(),
  }

  const usersService = {
    getUser: jest.fn(),
  }

  const jwtService = {
    sign: jest.fn(),
  }

  const encryptionService = {
    compare: jest.fn(),
  }

  beforeEach(() => {
    service = new AuthService(usersRepository as any, usersService as any, jwtService as any, encryptionService as any)
  })

  it('should login user and return token', async () => {
    const user = {
      email: 'test@test.com',
      _id: '1',
      role: 'USER',
      password: 'hashed',
    }

    usersRepository.findOneByEmailOrThrow.mockResolvedValue(user)
    encryptionService.compare.mockReturnValue({
      isPasswordCorrect: true,
      isEncryptionChanged: false,
    })
    jwtService.sign.mockReturnValue('token')
    usersService.getUser.mockReturnValue({ email: user.email })

    const result = await service.login({
      email: user.email,
      password: '123',
    } as any)

    expect(result.accessToken).toBe('token')
    expect(result.user.email).toBe(user.email)
  })
})
