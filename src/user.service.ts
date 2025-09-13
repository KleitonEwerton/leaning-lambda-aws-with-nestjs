import { Injectable } from '@nestjs/common';
import { UserDto } from './user.dto';

@Injectable()
export class UserService {
    private users: UserDto[] = [

        {
            "name": "joao",
            "pass": "123456",
            "idade": 30
        },
        {
            "name": "maria",
            "pass": "654321",
            "idade": 25
        },
        {
            "name": "pedro",
            "pass": "abcdef",
            "idade": 28
        }
    ];

    create(user: UserDto): UserDto {
        this.users.push(user);
        return user;
    }

    findAll(): UserDto[] {
        return this.users;
    }

    findOne(name: string): UserDto | undefined {
        return this.users.find(u => u.name === name);
    }

    update(name: string, data: Partial<UserDto>): UserDto | undefined {
        const user = this.findOne(name);
        if (user) {
            Object.assign(user, data);
        }
        return user;
    }

    remove(name: string): boolean {
        const idx = this.users.findIndex(u => u.name === name);
        if (idx >= 0) {
            this.users.splice(idx, 1);
            return true;
        }
        return false;
    }
}
