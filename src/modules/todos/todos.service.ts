import { EntityManager } from '@mikro-orm/core'
import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateTodoDto } from './dto/create-todo.dto'
import { UpdateTodoDto } from './dto/update-todo.dto'
import { Todo } from './entities/todo.entity'

@Injectable()
export class TodosService {
  constructor(private readonly em: EntityManager) {}

  async create(createTodoDto: CreateTodoDto) {
    const newTodo = this.em.create(Todo, {
      ...createTodoDto,
      isCompleted: false,
    })
    this.em.persist(newTodo)
    await this.em.flush()

    return newTodo // Todo
  }

  async findAll(): Promise<Todo[]> {
    const todos = await this.em.find(Todo, {})
    return todos // Loaded<Todo, never, PopulatePath.ALL, never>[]
  }

  async findOne(id: number): Promise<Todo> {
    const todo = await this.em.findOne(Todo, { id })
    if (!todo) {
      throw new NotFoundException(`Todo with ID #${id} not found`)
    }

    return todo // Loaded<Todo, never, "*", never>
  }

  async update(id: number, updateTodoDto: UpdateTodoDto) {
    const todo = await this.findOne(id)

    this.em.assign(todo, updateTodoDto)
    await this.em.flush()

    return todo
  }

  async remove(id: number) {
    const todo = await this.findOne(id)

    this.em.remove(todo)
    await this.em.flush()

    return todo
  }
}
