import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as bcrypt from "bcrypt";

@Injectable()
export class EncryptionService {
    private readonly salt: number;
    
    constructor(
        private configService: ConfigService,
    ) {
        this.salt = this.configService.get<number>("SALT")!;
    }

    async hashPassword(password: string): Promise<string> {
        return bcrypt.hash(password, this.salt);
    }

    async comparePassword(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }
}