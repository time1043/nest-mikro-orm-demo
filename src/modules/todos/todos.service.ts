import { EntityManager } from '@mikro-orm/core'
import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateTodoDto } from './dto/create-todo.dto'
import { UpdateTodoDto } from './dto/update-todo.dto'
import { Todo } from './entities/todo.entity'

@Injectable()
export class TodosService {
  constructor(private readonly em: EntityManager) {}

  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const newTodo = this.em.create(Todo, {
      ...createTodoDto,
      isCompleted: false,
    })
    this.em.persist(newTodo)
    await this.em.flush()

    return newTodo
  }

  async findAll(): Promise<Todo[]> {
    const todos = this.em.find(Todo, {})
    return todos
  }

  async findOne(id: number): Promise<Todo> {
    const todo = await this.em.findOne(Todo, { id })
    if (!todo) {
      throw new NotFoundException(`Todo with ID #${id} not found`)
    }

    return todo
  }

  async update(id: number, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.findOne(id)

    this.em.assign(todo, updateTodoDto)
    await this.em.flush()

    return todo
  }

  async remove(id: number): Promise<Todo> {
    const todo = await this.findOne(id)

    this.em.remove(todo)
    await this.em.flush()

    return todo
  }
}
