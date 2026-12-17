import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator'

enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

export class FilterTodoDto {
  @IsInt()
  @IsOptional()
  page: number = 1

  @IsInt()
  @IsOptional()
  limit: number = 5 // count

  @IsEnum(SortOrder)
  @IsOptional()
  sortOrder: SortOrder = SortOrder.ASC // default for id field

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  q?: string
}
