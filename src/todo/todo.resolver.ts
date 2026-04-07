import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { TodoService } from './todo.service';
import { Todo } from './todo.model';
import { CreateTodoInput } from './dto/create-todo.input';
import { UpdateTodoInput } from './dto/update-todo.input';

@Resolver(() => Todo)
export class TodoResolver {
  constructor(private todoService: TodoService) {}

  @Query(() => [Todo])
  todos() {
    return this.todoService.findAll();
  }

  @Mutation(() => Todo)
  createTodo(@Args('input') input: CreateTodoInput) {
    return this.todoService.create(input.title);
  }

  @Mutation(() => Todo)
  updateTodo(@Args('input') input: UpdateTodoInput) {
    const { id, ...data } = input;
    return this.todoService.update(id, data);
  }

  @Mutation(() => Todo)
  deleteTodo(@Args('id', { type: () => Int }) id: number) {
    return this.todoService.delete(id);
  }
}
