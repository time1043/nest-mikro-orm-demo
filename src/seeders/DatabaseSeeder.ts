import type { EntityManager } from '@mikro-orm/core'
import { Seeder } from '@mikro-orm/seeder'
import { TodoFactory } from './factories/todo.factory'

export class DatabaseSeeder extends Seeder {
  run(em: EntityManager) {
    new TodoFactory(em).make(25)
  }
}
