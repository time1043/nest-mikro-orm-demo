import { IsNotEmpty, MaxLength, MinLength } from 'class-validator'

export class CreateTodoDto {
  @MinLength(2)
  @IsNotEmpty()
  title!: string

  @MaxLength(100)
  @IsNotEmpty()
  content!: string
}
