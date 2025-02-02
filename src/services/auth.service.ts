import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtPayloadModel } from "src/models/jwt-payload.model";
import { JwtResponseModel } from "src/models/jwt-response.model";
import { UserModel } from "src/models/user.model";
import { EncryptionService } from "./encryption.service";
import { JwtService } from "./jwt.service";
import { UserService } from "./user.service";

@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService,
        private enctryptionService: EncryptionService,
    ) {
    }

    async authenticate(user: UserModel): Promise<JwtResponseModel> {
        const dbUser = await this.userService.getByUsername(user.username);
        if (!dbUser) {
            throw new UnauthorizedException;
        }

        const matchingPasswords = await this.enctryptionService.comparePassword(user.password, dbUser?.password);
        if (!matchingPasswords) {
            throw new UnauthorizedException;
        }

        const payload: JwtPayloadModel = {
            id: dbUser.id,
            username: dbUser.username,
        };

        const token = this.jwtService.generateToken(payload);

        return {
            token: token,
        };
    }
}