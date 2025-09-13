import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './user.dto';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post()
    create(@Body() user: UserDto) {
        return this.userService.create(user);
    }

    @Get()
    findAll() {
        return this.userService.findAll();
    }

    @Get(':name')
    findOne(@Param('name') name: string) {
        return this.userService.findOne(name);
    }

    @Put(':name')
    update(@Param('name') name: string, @Body() data: Partial<UserDto>) {
        return this.userService.update(name, data);
    }

    @Delete(':name')
    remove(@Param('name') name: string) {
        return this.userService.remove(name);
    }
}
