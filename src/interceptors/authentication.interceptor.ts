import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { JwtService } from 'src/services/jwt.service';

@Injectable()
export class AuthenticationInterceptor implements NestInterceptor {
    constructor(
        private readonly jwtService: JwtService
    ) { }

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const request = context.switchToHttp().getRequest();

        const token = request.headers.auth_token;
        if (!token) {
            request['user'] = null;
            return next.handle();
        }

        const decoded = this.jwtService.verifyToken(token);
        if (!decoded) {
            request['user'] = null;
            return next.handle();
        }

        request['user'] = decoded;
        return next.handle();
    }
}