import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import { catchError, throwError } from 'rxjs'

@Injectable()
export class DebugInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(
      catchError((err) => {
        console.log('\n🔥 REAL ERROR CAUGHT 🔥')
        console.log(err)
        console.log(err?.stack)
        return throwError(() => err)
      }),
    )
  }
}
