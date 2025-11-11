import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import {  CreateUserDto } from './Dtos/CreateUserDto';

@Controller('users')
export class UsersController {
users = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
  ];

  @Get()
  getAll() {
    return this.users;
  }

  @Get(':id')
getOne(@Param('id') id: number) {
  for (let i = 0; i < this.users.length; i++) {
    if (this.users[i].id === Number(id)) {
      return this.users[i];
    }
  }
  return { message: 'Utilisateur non trouvé' };
  }

  @Post()
  create(@Body() user: CreateUserDto) {
    const newUser = { id: this.users.length + 1, ...user };
    this.users.push(newUser);
    return newUser;
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() user: CreateUserDto) {
    const index = this.users.findIndex(u => u.id === +id);
    this.users[index] = { ...this.users[index], ...user };
    return this.users[index];
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    this.users = this.users.filter(u => u.id !== +id);
    return { message: 'Utilisateur supprimé' };
  }
}
