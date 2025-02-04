import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from 'src/services/jwt.service';

@Injectable()
export class AuthenticatedGuard implements CanActivate {
    constructor(
        private readonly jwtService: JwtService
    ) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const token = request.headers.auth_token;
        if (!token) {
            return false;
        }

        const decoded = this.jwtService.verifyToken(token);
        if (!decoded) {
            return false;
        }

        return true
    }
}