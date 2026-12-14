import { EntityRepository } from '@mikro-orm/core'
import { InjectRepository } from '@mikro-orm/nestjs'
import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateTodoDto } from './dto/create-todo.dto'
import { UpdateTodoDto } from './dto/update-todo.dto'
import { Todo } from './entities/todo.entity'

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: EntityRepository<Todo>,
  ) {}

  async create(createTodoDto: CreateTodoDto) {
    const todo = this.todoRepository.create({
      ...createTodoDto,
      isCompleted: false,
    })
    this.todoRepository.getEntityManager().persist(todo)
    await this.todoRepository.getEntityManager().flush()

    return todo
  }

  async findAll() {
    const todos = await this.todoRepository.findAll()
    return todos
  }

  async findOne(id: number) {
    const todo = await this.todoRepository.findOne({ id })
    if (!todo) {
      throw new NotFoundException(`Todo with ID #${id} not found`)
    }

    return todo
  }

  async update(id: number, updateTodoDto: UpdateTodoDto) {
    const todo = await this.findOne(id)

    this.todoRepository.assign(todo, updateTodoDto)
    await this.todoRepository.getEntityManager().flush()

    return todo
  }

  async remove(id: number) {
    const todo = await this.findOne(id)

    this.todoRepository.getEntityManager().remove(todo)
    await this.todoRepository.getEntityManager().flush()

    return todo
  }
}
