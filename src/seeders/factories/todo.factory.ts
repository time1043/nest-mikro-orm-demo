import { faker } from '@faker-js/faker'
import { Factory } from '@mikro-orm/seeder'
import { Todo } from '../../modules/todos/entities/todo.entity'

export class TodoFactory extends Factory<Todo> {
  model = Todo

  definition(): Partial<Todo> {
    return {
      title: faker.book.title(),
      content: faker.lorem.lines(1),
      isCompleted: faker.datatype.boolean(),
    }
  }
}
