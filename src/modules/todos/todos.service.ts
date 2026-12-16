import { EntityManager, EntityRepository, FilterQuery } from '@mikro-orm/core'
import { InjectRepository } from '@mikro-orm/nestjs'
import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateTodoDto } from './dto/create-todo.dto'
import { FilterTodoDto } from './dto/filter-todo.dto'
import { UpdateTodoDto } from './dto/update-todo.dto'
import { Todo } from './entities/todo.entity'

@Injectable()
export class TodosService {
  constructor(
    private readonly em: EntityManager,
    @InjectRepository(Todo)
    private readonly todoRepository: EntityRepository<Todo>,
  ) {}

  async create(createTodoDto: CreateTodoDto) {
    const todo = this.todoRepository.create({
      ...createTodoDto,
      isCompleted: false,
    })
    this.em.persist(todo)
    await this.em.flush()

    return todo // Todo
  }

  async findAll(filterTodoDto: FilterTodoDto): Promise<Todo[]> {
    const { page, sortOrder, q } = filterTodoDto

    const PAGINATION_LIMIT = Number(process.env.PAGINATION_LIMIT)
    const limit = PAGINATION_LIMIT > 0 ? PAGINATION_LIMIT : 5
    const offset = (page - 1) * limit

    const where: FilterQuery<Todo> = q ? { title: { $like: `%${q}%` } } : {}

    const todos = await this.todoRepository.findAll({
      where,
      limit,
      offset,
      orderBy: { id: sortOrder },
    })
    return todos // Loaded<Todo, never, "*", never>[]
  }

  async findOne(id: number): Promise<Todo> {
    const todo = await this.todoRepository.findOne({ id })
    if (!todo) {
      throw new NotFoundException(`Todo with ID #${id} not found`)
    }

    return todo // Loaded<Todo, never, "*", never>
  }

  async update(id: number, updateTodoDto: UpdateTodoDto) {
    const todo = await this.findOne(id)

    this.todoRepository.assign(todo, updateTodoDto)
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
