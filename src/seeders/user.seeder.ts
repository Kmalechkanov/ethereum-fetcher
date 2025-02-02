import { Injectable } from '@nestjs/common';
import { UserService } from 'src/services/user.service';

@Injectable()
export class UserSeeder {
    constructor(
        private userService: UserService,
    ) { }

    async seed() {
        const users = [
            { username: 'alice', password: 'alice' },
            { username: 'bob', password: 'bob' },
            { username: 'carol', password: 'carol' },
            { username: 'dave', password: 'dave' },
        ];
        for (const user of users) {
            const dbUser = await this.userService.getByUsername(user.username);
            if (!dbUser) {
                await this.userService.create(user);
            }
        }
    }
}