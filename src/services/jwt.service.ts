import { Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { JwtPayloadModel } from 'src/models/jwt-payload.model';

@Injectable()
export class JwtService {
  constructor(private nestJwtService: NestJwtService) {}

  generateToken(payload: JwtPayloadModel): string {
    return this.nestJwtService.sign(payload);
  }

  verifyToken(token: string): any {
    try {
      return this.nestJwtService.verify(token);
    } catch (error) {
      return null;
    }
  }
}