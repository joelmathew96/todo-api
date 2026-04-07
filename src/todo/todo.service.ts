import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TodoService {
  constructor(private prisma: PrismaService) {}

  create(title: string) {
    return this.prisma.todo.create({ data: { title } });
  }

  findAll() {
    return this.prisma.todo.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async update(id: number, data: any) {
  const todo = await this.prisma.todo.findUnique({
    where: { id },
  });

  if (!todo) {
    throw new Error('Todo not found');
  }

  return this.prisma.todo.update({
    where: { id },
    data,
  });
}

  delete(id: number) {
  return this.prisma.todo.delete({
    where: { id },
  }).catch(() => {
    return { id }; // prevent crash
  });
}
}