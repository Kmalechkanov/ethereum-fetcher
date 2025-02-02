import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule as NestJwtModule } from '@nestjs/jwt';
import { AuthenticationInterceptor } from 'src/interceptors/authentication.interceptor';
import { AuthService } from 'src/services/auth.service';
import { JwtService } from 'src/services/jwt.service';
import { EncryptionModule } from './encryption.module';
import { UserModule } from './user.module';

@Module({
  imports: [
    NestJwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    }),
    EncryptionModule,
    NestJwtModule,
    UserModule,
  ],
  providers: [
    JwtService,
    AuthService,
    AuthenticationInterceptor,
  ],
  exports: [
    AuthService,
    JwtService,
    AuthenticationInterceptor,
  ],
})
export class AuthModule { }