import { Controller, Get } from '@nestjs/common'

@Controller()
export class AppController {
  @Get()
  home() {
    return {
      name: 'SalatQuest API',
      status: 'running',
      documentation: '/api/doc',
    }
  }
}
