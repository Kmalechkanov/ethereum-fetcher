import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "src/entities/user.entity";
import { UserModel } from "src/models/user.model";
import { Repository } from "typeorm";
import { EncryptionService } from "./encryption.service";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User) private readonly userRepository: Repository<User>,
        private encpytionService: EncryptionService,
    ) {
    }

    // skipping validation for now. users will be only seeded with valid data.
    async create(user: UserModel): Promise<User> {
        const newUser: User = new User();
        newUser.username = user.username;
        newUser.password = await this.encpytionService.hashPassword(user.password);

        return this.userRepository.save(newUser);
    }

    async getByUsername(username: string): Promise<User | null> {
        return this.userRepository.findOne({ where: { username } });
    }
}